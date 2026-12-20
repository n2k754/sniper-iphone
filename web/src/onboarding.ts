import { Rpc } from '../../src/safety/rpc.js';
import type { Settings } from './settings.js';

/** L'app est-elle ouverte depuis l'écran d'accueil (et non dans un onglet Safari) ? */
export function isStandalone(): boolean {
  return (navigator as { standalone?: boolean }).standalone === true || matchMedia('(display-mode: standalone)').matches;
}

const isIos = () => /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

const SHARE_ICON = `<svg viewBox="0 0 24 24" width="22" height="22" aria-label="Partager" role="img"><path d="M12 3v12M7 8l5-5 5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`;
const PUBLIC_RPC = 'https://api.mainnet-beta.solana.com';

interface Step {
  id: string;
  html: () => string;
  skip?: () => boolean;
  bind?: (root: HTMLElement, next: () => void) => void;
}

/**
 * Assistant de premier lancement, entièrement sur le téléphone :
 * installation sur l'écran d'accueil, connexion Solana (RPC), capital fictif.
 */
export function runOnboarding(settings: Settings, save: (s: Settings) => void, onDone: () => void) {
  const draft: Settings = { ...settings };
  const root = document.createElement('div');
  root.className = 'onb';
  document.body.appendChild(root);

  const steps: Step[] = [
    {
      id: 'welcome',
      html: () => `<h2>Bienvenue</h2>
        <p>Ce bot repère les nouveaux memecoins Solana sur pump.fun, écarte ceux qui ressemblent à des arnaques, et gère les sorties tout seul.</p>
        <p><b>Il démarre en simulation (paper)</b> : aucun SOL n’est engagé. Le vrai trading n’est possible qu’après 100 trades simulés rentables, frais compris.</p>
        <p class="warn">La plupart des memecoins finissent à zéro. Ne mets jamais en jeu de l’argent que tu ne peux pas perdre.</p>
        <button class="big go" data-next>Commencer</button>`,
    },
    {
      id: 'install',
      skip: () => isStandalone(),
      html: () => `<h2>Installer l’app</h2>
        ${
          isIos()
            ? `<ol class="steps">
                <li>Appuie sur <b>Partager</b> <span class="ico">${SHARE_ICON}</span> en bas de Safari (ou en haut sur iPad).</li>
                <li>Fais défiler et choisis <b>Sur l’écran d’accueil</b>, puis <b>Ajouter</b>.</li>
                <li>Ferme Safari et ouvre <b>Sniper</b> depuis ton écran d’accueil.</li>
              </ol>
              <p class="warn">Important : sur iPhone, l’app de l’écran d’accueil et Safari ne partagent pas leurs données. Fais les réglages <b>dans l’app</b>, pas ici. En plus, iOS peut effacer les données d’un site Safari inutilisé pendant 7 jours, pas celles d’une app de l’écran d’accueil.</p>`
            : `<p>Ouvre cette page dans <b>Safari sur ton iPhone</b>, puis Partager › <b>Sur l’écran d’accueil</b>. Sur Android : menu ⋮ › <b>Ajouter à l’écran d’accueil</b>.</p>`
        }
        <button class="ghost" data-next>Continuer quand même ici</button>`,
    },
    {
      id: 'rpc',
      html: () => `<h2>Connexion à Solana</h2>
        <p>Le bot a besoin d’un accès à la blockchain (un « RPC ») pour faire ses contrôles anti-arnaque. Helius en donne un gratuit, en 2 minutes depuis ton téléphone :</p>
        <ol class="steps">
          <li>Ouvre <a href="https://www.helius.dev" target="_blank" rel="noopener">helius.dev</a> et crée un compte gratuit (« Start for free »).</li>
          <li>Sur ton tableau de bord, copie l’URL <b>Mainnet</b> (elle commence par <code>https://mainnet.helius-rpc.com/?api-key=</code>).</li>
          <li>Reviens ici et appuie sur <b>Coller</b>.</li>
        </ol>
        <label><span>URL du RPC</span><input id="onb-rpc" type="url" autocapitalize="off" autocomplete="off" placeholder="https://mainnet.helius-rpc.com/?api-key=…" value="${draft.RPC_URL ?? ''}"></label>
        <div class="two"><button class="ghost" id="onb-paste">Coller</button><button class="ghost" id="onb-test">Tester</button></div>
        <p id="onb-out" class="muted"></p>
        <button class="big go" id="onb-rpc-ok">Continuer</button>
        <button class="link" id="onb-public">Essayer sans compte (RPC public, beaucoup plus lent)</button>`,
      bind: (r, next) => {
        const input = r.querySelector<HTMLInputElement>('#onb-rpc')!;
        const out = r.querySelector<HTMLElement>('#onb-out')!;
        const test = async () => {
          const url = input.value.trim();
          if (!/^https:\/\//.test(url)) {
            out.textContent = 'L’URL doit commencer par https://';
            return false;
          }
          out.textContent = 'Test en cours…';
          try {
            const slot = await new Rpc(url).call<number>('getSlot', []);
            out.textContent = `✅ Connecté à Solana (bloc ${slot.toLocaleString('fr-FR')})`;
            return true;
          } catch (e) {
            out.textContent = `❌ ${(e as Error).message}. Vérifie l’URL copiée.`;
            return false;
          }
        };
        r.querySelector('#onb-paste')!.addEventListener('click', async () => {
          try {
            input.value = (await navigator.clipboard.readText()).trim();
            void test();
          } catch {
            out.textContent = 'Appuie longuement dans le champ puis « Coller ».';
            input.focus();
          }
        });
        r.querySelector('#onb-test')!.addEventListener('click', () => void test());
        r.querySelector('#onb-rpc-ok')!.addEventListener('click', async () => {
          if (!(await test())) return;
          draft.RPC_URL = input.value.trim();
          next();
        });
        r.querySelector('#onb-public')!.addEventListener('click', () => {
          draft.RPC_URL = PUBLIC_RPC;
          next();
        });
      },
    },
    {
      id: 'capital',
      html: () => `<h2>Capital de simulation</h2>
        <p>Avec combien de SOL veux-tu simuler ? Chaque trade engage ${draft.RISK_PER_TRADE_PCT || '0,75'} % de ce capital.</p>
        <label><span>Capital fictif (SOL)</span><input id="onb-cap" type="text" inputmode="decimal" value="${draft.CAPITAL_SOL || '10'}"></label>
        <p class="muted">En dessous d’environ 10 SOL, les frais fixes de chaque transaction mangent une grosse part des gains : simule avec le capital que tu comptes vraiment utiliser.</p>
        <button class="big go" id="onb-cap-ok">Continuer</button>`,
      bind: (r, next) => {
        r.querySelector('#onb-cap-ok')!.addEventListener('click', () => {
          const v = Number(r.querySelector<HTMLInputElement>('#onb-cap')!.value.replace(',', '.'));
          if (!(v > 0)) return;
          draft.CAPITAL_SOL = String(v);
          next();
        });
      },
    },
    {
      id: 'ready',
      html: () => `<h2>C’est prêt</h2>
        <ul class="steps">
          <li>Le bot ne travaille que <b>si l’app est ouverte et l’écran allumé</b> : iOS le met en pause sinon.</li>
          <li>Branche ton iPhone et règle <b>Réglages › Luminosité et affichage › Verrouillage automatique › Jamais</b> pendant les sessions.</li>
          <li>Suis les résultats dans l’onglet <b>Stats</b>. Tous les seuils de la stratégie sont modifiables dans <b>Réglages</b>.</li>
        </ul>
        <button class="big go" data-next>Démarrer le bot</button>`,
    },
  ];

  let i = 0;
  const show = () => {
    while (i < steps.length && steps[i].skip?.()) i++;
    if (i >= steps.length) {
      draft.ONBOARDED = 'true';
      save(draft);
      root.remove();
      onDone();
      return;
    }
    const st = steps[i];
    const shown = steps.filter((s) => !s.skip?.());
    const pos = shown.indexOf(st);
    root.innerHTML = `<div class="onb-card"><div class="dots">${shown.map((_, k) => `<i class="${k <= pos ? 'on' : ''}"></i>`).join('')}</div>${st.html()}</div>`;
    const next = () => {
      i++;
      show();
    };
    root.querySelectorAll('[data-next]').forEach((b) => b.addEventListener('click', next));
    st.bind?.(root, next);
    root.scrollTop = 0;
  };
  show();
}

/** Partage des résultats via la feuille de partage iOS (Fichiers, Notes, Mail…) */
export async function shareCsv(filename: string, csv: string): Promise<string> {
  const file = new File([csv], filename, { type: 'text/csv' });
  const nav = navigator as Navigator & { canShare?: (d: ShareData) => boolean };
  try {
    if (nav.canShare?.({ files: [file] })) {
      await navigator.share({ files: [file], title: filename });
      return 'Résultats partagés.';
    }
  } catch (e) {
    if ((e as Error).name === 'AbortError') return '';
  }
  try {
    await navigator.clipboard.writeText(csv);
    return 'Résultats copiés : colle-les dans Notes ou un e-mail.';
  } catch {
    return 'Partage impossible sur cet appareil.';
  }
}
