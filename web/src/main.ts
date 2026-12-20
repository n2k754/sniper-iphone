import type { Config } from '../../src/configCore.js';
import { Engine } from '../../src/engine.js';
import type { Executor } from '../../src/exec/executor.js';
import { PaperExecutor } from '../../src/exec/paper.js';
import { addLogSink, log } from '../../src/logger.js';
import { RiskManager } from '../../src/risk/riskManager.js';
import { OnChainSafetyChecker } from '../../src/safety/checks.js';
import { DevHistory } from '../../src/safety/devHistory.js';
import { Rpc } from '../../src/safety/rpc.js';
import { computeStats, liveGateVerdict, type Stats } from '../../src/stats.js';
import type { ClosedTrade } from '../../src/types.js';
import { BrowserFeed } from './feed.js';
import { BrowserLiveExecutor, keypairFromBase58 } from './live.js';
import { configFrom, GROUPS, loadSettings, saveSettings, type Settings } from './settings.js';
import { isStandalone, runOnboarding, shareCsv } from './onboarding.js';
import { IdbStore } from './store.js';

// ------------------------------------------------------------------ utilitaires
const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
const esc = (v: unknown) =>
  String(v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
const sol = (n: number, d = 3) => `${n >= 0 ? '+' : '−'}${Math.abs(n).toFixed(d)}`;
const pct = (n: number, d = 1) => `${n >= 0 ? '+' : '−'}${Math.abs(n).toFixed(d)} %`;
const hhmm = (ts: number) => new Date(ts).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });

interface Activity {
  ts: number;
  text: string;
  kind: 'buy' | 'sell' | 'win' | 'loss' | 'warn' | 'info';
  mint?: string;
}

// ------------------------------------------------------------------ état global
let store: IdbStore;
let settings: Settings;
let cfg: Config;
let exec: Executor;
let engine: Engine;
let feed: BrowserFeed;
let devs: DevHistory;
let running = false;
let connected = false;
let lastTick = Date.now();
let tickTimer: number | undefined;
let wakeLock: WakeLockSentinel | null = null;
let audio: AudioContext | null = null;
let activity: Activity[] = [];
let tab = 'positions';
let startupError = '';

function kindOf(text: string): Activity['kind'] {
  if (text.startsWith('🟢')) return 'buy';
  if (text.startsWith('🟡')) return 'sell';
  if (text.startsWith('✅')) return 'win';
  if (text.startsWith('❌')) return 'loss';
  if (text.startsWith('⚠️') || text.startsWith('⏸')) return 'warn';
  return 'info';
}

function pushActivity(text: string, kind = kindOf(text), mint?: string) {
  activity.unshift({ ts: Date.now(), text, kind, mint });
  if (activity.length > 300) activity.length = 300;
  store.writeJson('activity', activity.slice(0, 300));
  if (kind === 'buy' || kind === 'win' || kind === 'loss' || kind === 'sell') beep(kind === 'loss' ? 330 : 660);
  if (tab === 'activity') renderActivity();
}

function beep(freq: number) {
  if (!audio || settings.SOUND === 'false') return;
  const o = audio.createOscillator();
  const g = audio.createGain();
  o.frequency.value = freq;
  g.gain.setValueAtTime(0.15, audio.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 0.25);
  o.connect(g).connect(audio.destination);
  o.start();
  o.stop(audio.currentTime + 0.26);
}

// ------------------------------------------------------------------ démarrage
async function boot() {
  store = await IdbStore.open();
  settings = loadSettings();
  cfg = configFrom(settings);
  activity = store.readJson<Activity[]>('activity', []);

  addLogSink((level, msg) => {
    if (level === 'warn' || level === 'error') pushActivity(`⚠️ ${msg}`, 'warn');
  });

  exec = new PaperExecutor(cfg);
  if (cfg.mode === 'live') {
    const v = liveGateVerdict(paperStats(), cfg.liveGate.minPaperTrades);
    if (cfg.liveGate.enabled && !v.ok) startupError = `Mode live refusé : ${v.why}. Le bot reste en paper.`;
    else {
      try {
        exec = new BrowserLiveExecutor(cfg);
      } catch (e) {
        startupError = `Mode live impossible : ${(e as Error).message}. Le bot reste en paper.`;
      }
    }
  }
  if (exec.kind === 'paper') cfg = { ...cfg, mode: 'paper' };

  devs = new DevHistory(store, 3);
  const saved = store.readJson<any>(`state-${exec.kind}.json`, undefined);
  const risk = new RiskManager(cfg, saved?.risk);
  feed = new BrowserFeed(cfg.pumpPortalWs, cfg.pumpPortalApiKey);
  engine = new Engine(cfg, exec, new OnChainSafetyChecker(cfg, devs), risk, store, devs, {
    notify: (text, buttons) => pushActivity(text, kindOf(text), buttons?.[0]?.data.replace('sell:', '')),
  }, {
    subscribe: (m) => feed.subscribeTrades(m),
    unsubscribe: (m) => feed.unsubscribeTrades(m),
    persist: true,
  });
  engine.restore(saved);

  feed.onEvent = (ev) => {
    engine.handle(ev).catch((e) => log.error(`handle: ${(e as Error).message}`));
  };
  feed.onStatus = (c) => {
    connected = c;
    renderHeader();
  };

  if (!store.persistent) startupError ||= 'Navigation privée : rien ne sera conservé. Ouvre la page dans un onglet normal.';

  bindUi();
  renderAll();
  window.setInterval(() => {
    renderHeader();
    if (tab === 'positions') renderPositions();
  }, 1000);

  // Demande à iOS de ne pas effacer les données de l'app
  void navigator.storage?.persist?.().catch(() => {});

  if (settings.ONBOARDED !== 'true') {
    runOnboarding(settings, (s) => saveSettings(s), () => {
      sessionStorage.setItem('autostart', '1');
      location.reload();
    });
    return;
  }

  // Les positions restaurées doivent être surveillées : on relance automatiquement
  if (engine.positions.size || sessionStorage.getItem('autostart')) {
    sessionStorage.removeItem('autostart');
    start();
  }
}

function paperStats(): Stats {
  return computeStats(store.readLines<ClosedTrade>('trades-paper.jsonl'));
}

// ------------------------------------------------------------------ marche / arrêt
async function start() {
  if (running) return;
  running = true;
  try {
    audio ??= new AudioContext();
    await audio.resume();
  } catch {
    audio = null;
  }
  feed.start();
  lastTick = Date.now();
  tickTimer = window.setInterval(tick, 2000);
  await keepAwake();
  pushActivity(`▶️ Bot démarré en mode ${exec.kind.toUpperCase()}`, 'info');
  renderAll();
}

function stop() {
  running = false;
  feed.stop();
  clearInterval(tickTimer);
  wakeLock?.release().catch(() => {});
  wakeLock = null;
  pushActivity(
    `⏹ Bot arrêté${engine.positions.size ? ` — ${engine.positions.size} position(s) ouverte(s) ne sont plus surveillées` : ''}`,
    engine.positions.size ? 'warn' : 'info',
  );
  renderAll();
}

async function tick() {
  const now = Date.now();
  // Une minuterie très en retard = la page a été mise en veille par iOS
  if (now - lastTick > 15_000) engine.onResume(now - lastTick);
  lastTick = now;
  try {
    await engine.tick();
  } catch (e) {
    log.error(`tick: ${(e as Error).message}`);
  }
  devs.flush();
}

async function keepAwake() {
  try {
    if ('wakeLock' in navigator) wakeLock = await navigator.wakeLock.request('screen');
  } catch {
    wakeLock = null;
  }
  renderHeader();
}

document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible' && running) {
    feed.kick();
    void keepAwake();
    const gap = Date.now() - lastTick;
    if (gap > 15_000) {
      lastTick = Date.now();
      engine.onResume(gap);
    }
  }
  if (document.visibilityState === 'hidden') store.flush();
});
window.addEventListener('pagehide', () => store.flush());

// ------------------------------------------------------------------ rendu
function renderAll() {
  renderHeader();
  renderTabs();
  renderPositions();
  renderActivity();
  renderStats();
  renderSettings();
}

function renderHeader() {
  const r = engine.risk.state;
  const blockers = engine.risk.blockers(Date.now(), engine.positions.size, 0);
  $('mode').textContent = exec.kind === 'live' ? 'LIVE' : 'PAPER';
  $('mode').className = `badge ${exec.kind}`;
  const status = !running ? 'Arrêté' : connected ? 'En marche' : 'Connexion…';
  $('status').textContent = status;
  $('status').className = `status ${!running ? 'off' : connected ? 'on' : 'wait'}`;
  $('capital').textContent = `${r.equitySol.toFixed(3)} SOL`;
  $('day').textContent = `${sol(r.dayPnlSol, 4)} SOL aujourd’hui`;
  $('day').className = r.dayPnlSol >= 0 ? 'up' : 'down';
  $('npos').textContent = `${engine.positions.size}/${cfg.risk.maxOpenPositions}`;
  $('nwatch').textContent = String(engine.tokens.size);
  $('nseen').textContent = String(engine.counters.seen);
  const btn = $('toggle');
  btn.textContent = running ? 'Arrêter le bot' : 'Démarrer le bot';
  btn.className = running ? 'big stop' : 'big go';
  const notes: string[] = [];
  if (startupError) notes.push(startupError);
  if (running && !wakeLock) notes.push('Garde cette page ouverte et l’écran allumé : iOS met le bot en pause en arrière-plan. Réglages iPhone › Luminosité › Verrouillage auto : Jamais.');
  if (running && blockers.length) notes.push(`Entrées bloquées : ${blockers.join(', ')}`);
  if (!settings.RPC_URL || settings.RPC_URL.includes('api.mainnet-beta.solana.com'))
    notes.push('RPC public : les contrôles anti-arnaque seront lents. Ajoute une URL Helius gratuite dans Réglages.');
  if (!isStandalone() && /iPhone|iPad/.test(navigator.userAgent))
    notes.push('Tu es dans Safari : installe l’app (Partager › Sur l’écran d’accueil) et utilise-la depuis l’écran d’accueil.');
  $('notes').innerHTML = notes.map((n) => `<p>${esc(n)}</p>`).join('');
}

function renderTabs() {
  $('hero').hidden = tab !== 'positions';
  for (const t of ['positions', 'activity', 'stats', 'settings']) {
    $(`tab-${t}`).hidden = t !== tab;
    $(`nav-${t}`).setAttribute('aria-current', String(t === tab));
  }
}

function renderPositions() {
  const now = Date.now();
  const list = [...engine.positions.values()];
  $('positions').innerHTML = list.length
    ? list
        .map((p) => {
          const s = engine.tokens.get(p.mint);
          const price = s?.priceKnown ? s.price : p.entryPrice;
          const g = (price / p.entryPrice - 1) * 100;
          const value = p.realizedSol + p.tokens * price;
          const steps = [
            ['TP1', p.tp1Done],
            ['TP2', p.tp2Done],
          ]
            .map(([l, d]) => `<span class="chip ${d ? 'done' : ''}">${l}</span>`)
            .join('');
          return `<article class="pos">
            <div class="row"><strong>${esc(p.symbol || p.mint.slice(0, 6))}</strong><span class="${g >= 0 ? 'up' : 'down'} big-num">${pct(g)}</span></div>
            <div class="row muted"><span>${((now - p.openedAt) / 60_000).toFixed(0)} min · mise ${p.costSol.toFixed(3)} SOL · valeur ${value.toFixed(3)}</span>${steps}</div>
            <div class="bar"><i style="width:${Math.max(0, Math.min(100, ((g + cfg.exit.stopLossPct) / (cfg.exit.tp2Pct + cfg.exit.stopLossPct)) * 100))}%"></i></div>
            <div class="row"><a href="https://pump.fun/coin/${esc(p.mint)}" target="_blank" rel="noopener">Voir sur pump.fun</a>
            <button class="sell" data-sell="${esc(p.mint)}">Vendre</button></div>
          </article>`;
        })
        .join('') + `<button class="ghost danger" id="sellall">Tout vendre</button>`
    : `<div class="empty"><p>Aucune position ouverte.</p><p class="muted">${
        running ? 'Le bot surveille les nouveaux tokens et n’achète que ceux qui passent tous les filtres. Il peut se passer longtemps sans entrée : c’est normal.' : 'Appuie sur « Démarrer le bot ».'
      }</p></div>`;
}

function renderActivity() {
  const rej = engine.topRejects(6);
  const c = engine.counters;
  $('funnel').innerHTML = [
    ['Tokens vus', c.seen],
    ['Contrôles anti-rug', c.safetyChecks],
    ['Passés', c.safetyPassed],
    ['Achats', c.entries],
  ]
    .map(([l, v]) => `<div><b>${v}</b><span>${l}</span></div>`)
    .join('');
  $('rejects').innerHTML = rej
    ? rej
        .split('\n')
        .map((l) => `<li>${esc(l)}</li>`)
        .join('')
    : '<li class="muted">Pas encore de données.</li>';
  $('log').innerHTML = activity.length
    ? activity
        .slice(0, 150)
        .map((a) => `<li class="${a.kind}"><time>${hhmm(a.ts)}</time><span>${esc(a.text).replace(/\n/g, '<br>')}</span></li>`)
        .join('')
    : '<li class="muted">Rien pour le moment.</li>';
}

function renderStats() {
  const mode = exec.kind;
  const trades = store.readLines<ClosedTrade>(`trades-${mode}.jsonl`);
  const s = computeStats(trades);
  const gate = liveGateVerdict(paperStats(), cfg.liveGate.minPaperTrades);
  $('gate').innerHTML = `<b>${gate.ok ? 'Passage en live possible' : 'Pas encore prêt pour le live'}</b><span>${esc(gate.why)}</span>`;
  $('gate').className = `gate ${gate.ok ? 'ok' : ''}`;
  $('kpis').innerHTML = [
    ['Trades', String(s.trades)],
    ['Gagnants', `${s.winRate.toFixed(0)} %`],
    ['P&L', `${sol(s.pnlSol, 3)} SOL`],
    ['Espérance / trade', pct(s.expectancyPct, 2)],
    ['Profit factor', Number.isFinite(s.profitFactor) ? s.profitFactor.toFixed(2) : '∞'],
    ['Drawdown max', `${s.maxDrawdownSol.toFixed(3)} SOL`],
  ]
    .map(([l, v]) => `<div><span>${l}</span><b>${v}</b></div>`)
    .join('');
  const exits = Object.entries(s.byExit).sort((a, b) => b[1].n - a[1].n);
  const maxN = Math.max(1, ...exits.map(([, v]) => v.n));
  $('exits').innerHTML = exits.length
    ? exits
        .map(([k, v]) => `<div class="hrow"><span>${esc(k)}</span><i style="width:${(v.n / maxN) * 100}%"></i><b class="${v.pnlSol >= 0 ? 'up' : 'down'}">${v.n} · ${sol(v.pnlSol, 3)}</b></div>`)
        .join('')
    : '<p class="muted">Aucun trade clôturé.</p>';
  $('trades').innerHTML = trades
    .slice(-30)
    .reverse()
    .map((t) => `<li><span>${esc(t.symbol)} <small>${hhmm(t.closedAt)} · ${esc(t.exitReasons.join(' → '))}</small></span><b class="${t.pnlSol >= 0 ? 'up' : 'down'}">${pct(t.pnlPct)}</b></li>`)
    .join('');
  $('statsmode').textContent = mode === 'live' ? 'Résultats LIVE' : 'Résultats PAPER';
}

function renderSettings() {
  const mode = settings.MODE === 'live' ? 'live' : 'paper';
  const field = (f: (typeof GROUPS)[number]['fields'][number]) => {
    const cur = settings[f.key] ?? String(f.get(cfg));
    const id = `s-${f.key}`;
    let input: string;
    if (f.type === 'bool') input = `<input type="checkbox" id="${id}" ${cur === 'true' ? 'checked' : ''}>`;
    else if (f.type === 'select')
      input = `<select id="${id}">${f.options!.map(([v, l]) => `<option value="${v}" ${v === cur ? 'selected' : ''}>${esc(l)}</option>`).join('')}</select>`;
    else
      input = `<input id="${id}" ${f.type === 'secret' ? 'type="password" autocomplete="off"' : f.type === 'text' ? 'type="url" autocapitalize="off"' : 'type="text" inputmode="decimal"'} value="${esc(cur)}">`;
    return `<label class="${f.type === 'bool' ? 'check' : ''}"><span>${esc(f.label)}</span>${input}${f.help ? `<small>${esc(f.help)}</small>` : ''}</label>`;
  };
  $('settings').innerHTML =
    `<fieldset><legend>Mode</legend>
      <label><span>Mode de trading</span><select id="s-MODE">
        <option value="paper" ${mode === 'paper' ? 'selected' : ''}>Paper : simulation, aucun SOL engagé</option>
        <option value="live" ${mode === 'live' ? 'selected' : ''}>Live : vraies transactions</option></select>
        <small>Le live est refusé tant que le paper n’a pas fait ${cfg.liveGate.minPaperTrades} trades avec une espérance positive après frais.</small></label>
      <div id="livebox" ${mode === 'live' ? '' : 'hidden'}>
        <label><span>Clé privée du wallet DÉDIÉ</span><input id="s-WALLET_PRIVATE_KEY" type="password" autocomplete="off" value="${esc(settings.WALLET_PRIVATE_KEY ?? '')}">
        <small>Crée un nouveau wallet dans Phantom, mets-y seulement le capital de trading, exporte sa clé privée. Jamais ta clé principale. Elle reste sur ce téléphone.</small></label>
        <p id="walletpub" class="muted"></p>
      </div>
      <label class="check"><span>Son à chaque achat / vente</span><input type="checkbox" id="s-SOUND" ${settings.SOUND === 'false' ? '' : 'checked'}></label>
    </fieldset>` +
    GROUPS.map((g) => `<fieldset><legend>${esc(g.title)}</legend>${g.fields.map(field).join('')}</fieldset>`).join('') +
    `<div class="actions"><button class="big go" id="save">Enregistrer</button>
      <button class="ghost" id="test">Tester la connexion</button>
      <div id="testout"></div>
      <button class="ghost" id="guide">Revoir le guide de démarrage</button>
      <button class="ghost danger" id="reset">Effacer les données paper</button></div>`;
  showWalletPub();
}

function showWalletPub() {
  const el = document.getElementById('walletpub');
  const key = (document.getElementById('s-WALLET_PRIVATE_KEY') as HTMLInputElement | null)?.value;
  if (!el) return;
  if (!key) {
    el.textContent = '';
    return;
  }
  try {
    el.textContent = `Adresse du wallet : ${keypairFromBase58(key).publicKey}`;
  } catch (e) {
    el.textContent = `⚠️ ${(e as Error).message}`;
  }
}

// ------------------------------------------------------------------ actions
function bindUi() {
  $('toggle').addEventListener('click', () => (running ? stop() : start()));
  for (const t of ['positions', 'activity', 'stats', 'settings'])
    $(`nav-${t}`).addEventListener('click', () => {
      tab = t;
      renderTabs();
      if (t === 'activity') renderActivity();
      if (t === 'stats') renderStats();
      if (t === 'positions') renderPositions();
      window.scrollTo(0, 0);
    });

  document.addEventListener('click', async (e) => {
    const el = (e.target as HTMLElement).closest('button');
    if (!el) return;
    if (el.dataset.sell) {
      el.disabled = true;
      el.textContent = 'Vente…';
      pushActivity(await engine.manualSell(el.dataset.sell), 'info');
      renderPositions();
    } else if (el.id === 'sellall') {
      if (el.dataset.armed !== '1') {
        el.dataset.armed = '1';
        el.textContent = 'Confirmer : tout vendre';
        return;
      }
      el.disabled = true;
      pushActivity(await engine.sellAll(), 'info');
      renderPositions();
    } else if (el.id === 'save') saveFromForm();
    else if (el.id === 'guide') {
      if (running) stop();
      saveSettings({ ...settings, ONBOARDED: 'false' });
      location.reload();
    } else if (el.id === 'share') {
      const trades = store.readLines<ClosedTrade>(`trades-${exec.kind}.jsonl`);
      const head = 'ouverture;fermeture;token;mint;mise_sol;recupere_sol;pnl_sol;pnl_pct;gain_max_pct;sorties';
      const rows = trades.map((t) =>
        [new Date(t.openedAt).toLocaleString('fr-FR'), new Date(t.closedAt).toLocaleString('fr-FR'), t.symbol, t.mint, t.costSol.toFixed(5), t.proceedsSol.toFixed(5), t.pnlSol.toFixed(5), t.pnlPct.toFixed(2), t.maxGainPct.toFixed(1), t.exitReasons.join(' > ')]
          .map((v) => String(v).replace(/;/g, ','))
          .join(';'),
      );
      const msg = await shareCsv(`sniper-${exec.kind}-${new Date().toLocaleDateString('fr-FR').replace(/\//g, '-')}.csv`, [head, ...rows].join('\n'));
      if (msg) $('sharemsg').textContent = msg;
    } else if (el.id === 'test') void testConnection();
    else if (el.id === 'reset') {
      if (el.dataset.armed !== '1') {
        el.dataset.armed = '1';
        el.textContent = 'Confirmer : tout effacer (paper)';
        return;
      }
      if (running) stop();
      store.remove('trades-paper.jsonl');
      store.remove('state-paper.json');
      store.remove('activity');
      store.flush();
      setTimeout(() => location.reload(), 300);
    }
  });
  document.addEventListener('change', (e) => {
    const t = e.target as HTMLElement;
    if (t.id === 's-MODE') $('livebox').hidden = (t as HTMLSelectElement).value !== 'live';
  });
  document.addEventListener('input', (e) => {
    if ((e.target as HTMLElement).id === 's-WALLET_PRIVATE_KEY') showWalletPub();
  });
}

function saveFromForm() {
  const next: Settings = { ...settings };
  const read = (key: string) => document.getElementById(`s-${key}`) as HTMLInputElement | HTMLSelectElement | null;
  for (const key of ['MODE', 'WALLET_PRIVATE_KEY', ...GROUPS.flatMap((g) => g.fields.map((f) => f.key))]) {
    const el = read(key);
    if (!el) continue;
    next[key] = el instanceof HTMLInputElement && el.type === 'checkbox' ? String(el.checked) : el.value.trim().replace(',', '.');
  }
  next.SOUND = String((read('SOUND') as HTMLInputElement).checked);
  if (next.MODE === 'live') {
    const gate = liveGateVerdict(paperStats(), cfg.liveGate.minPaperTrades);
    if (!gate.ok) {
      $('testout').innerHTML = `<p class="down">Live refusé : ${esc(gate.why)}. Repasse en Paper pour enregistrer.</p>`;
      $('testout').scrollIntoView({ block: 'center' });
      return;
    } else {
      try {
        keypairFromBase58(next.WALLET_PRIVATE_KEY ?? '');
      } catch (e) {
        $('testout').innerHTML = `<p class="down">Clé privée : ${esc((e as Error).message)}</p>`;
        return;
      }
    }
  }
  if (running && engine.positions.size && next.MODE !== settings.MODE) {
    $('testout').innerHTML = '<p class="down">Ferme d’abord tes positions avant de changer de mode.</p>';
    return;
  }
  saveSettings(next);
  store.flush();
  // Le bot redémarre avec les nouveaux réglages (les positions sont conservées)
  setTimeout(() => location.reload(), 200);
}

async function testConnection() {
  const out = $('testout');
  const lines: string[] = [];
  const show = () => (out.innerHTML = lines.map((l) => `<p>${l}</p>`).join(''));
  const rpcUrl = ((document.getElementById('s-RPC_URL') as HTMLInputElement)?.value || cfg.rpcUrl).trim();
  lines.push('RPC… ');
  show();
  try {
    const slot = await new Rpc(rpcUrl).call<number>('getSlot', []);
    lines[0] = `✅ RPC OK (slot ${slot})`;
  } catch (e) {
    lines[0] = `❌ RPC : ${esc((e as Error).message)}`;
  }
  lines.push('Flux PumpPortal…');
  show();
  lines[1] = await new Promise<string>((resolve) => {
    const ws = new WebSocket(cfg.pumpPortalWs);
    const t = setTimeout(() => {
      ws.close();
      resolve('❌ Flux PumpPortal : pas de réponse en 8 s');
    }, 8000);
    ws.onopen = () => ws.send(JSON.stringify({ method: 'subscribeNewToken' }));
    ws.onmessage = (m) => {
      if (String(m.data).includes('mint')) {
        clearTimeout(t);
        ws.close();
        resolve('✅ Flux PumpPortal OK (nouveaux tokens reçus)');
      }
    };
    ws.onerror = () => {
      clearTimeout(t);
      resolve('❌ Flux PumpPortal : connexion refusée');
    };
  });
  lines.push('API de trading (live)…');
  show();
  try {
    const r = await fetch(cfg.pumpPortalTradeUrl, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}' });
    lines[2] = `✅ API de trading joignable depuis Safari (HTTP ${r.status}) : le mode live peut fonctionner`;
  } catch {
    lines[2] = '❌ L’API de trading PumpPortal refuse les requêtes venant d’un navigateur : le mode live est impossible depuis Safari (le paper fonctionne).';
  }
  show();
}

boot().catch((e) => {
  document.body.innerHTML = `<p style="padding:24px">Erreur au démarrage : ${esc((e as Error).message)}</p>`;
});
