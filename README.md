# Sniper memecoins Solana (pump.fun → PumpSwap)

## 📱 Version iPhone (la plus simple)

Le bot complet tourne **dans Safari**, sans serveur, sans Telegram : même stratégie, mêmes filtres anti-rug, mêmes règles de sortie et de risque, paper trading d'abord.

Aucun ordinateur n'est nécessaire : tout se fait sur l'iPhone.

1. Ouvre **https://n2k754.github.io/sniper-iphone/** dans **Safari**.
2. Un guide s'affiche et accompagne chaque étape :
   - installer l'app (Partager › **Sur l'écran d'accueil**) ;
   - créer une clé gratuite sur helius.dev et la coller avec le bouton **Coller** ;
   - choisir le capital à simuler.
3. Ouvre **Sniper** depuis l'écran d'accueil et démarre le bot.

Le guide peut être relancé depuis Réglages. L'onglet Stats permet d'**exporter les résultats en CSV** via le menu Partager d'iOS (Fichiers, Notes, Mail).

**Limite d'iOS** : le bot ne travaille que si l'app est ouverte **et l'écran allumé** (iOS met les pages en pause en arrière-plan). Mets ton iPhone en charge et règle *Luminosité › Verrouillage auto* sur *Jamais* pendant les sessions. Au retour de veille, le bot reprend proprement : il oublie les tokens dont il a raté des transactions et attend un prix frais pour les positions ouvertes.

Les données (trades, réglages, historique des devs) restent **sur ton téléphone**. Le code de l'app est dans `web/` ; `npm run build:web` la reconstruit dans `docs/` (servi par GitHub Pages).

---

## 🖥️ Version serveur (24 h/24, avec Telegram)

Bot qui surveille les nouveaux tokens pump.fun et applique **ta** stratégie : filtres anti-rug stricts, momentum, entrée sur pullback, sorties échelonnées, gestion du risque. Il se pilote **depuis ton téléphone via Telegram**.

> ⚠️ **Aucun bot ne peut être garanti rentable.** Celui-ci est construit pour *mesurer* honnêtement si ta stratégie l'est : il démarre en **paper trading**, enregistre tout, et **refuse de passer en live** tant que le paper n'a pas montré une espérance positive **après frais** sur au moins 100 trades.

---

## Pourquoi « mobile » = Telegram + serveur

Un sniper doit tourner 24 h/24 avec une connexion stable et faible latence. Un téléphone coupe les apps en arrière-plan (iOS surtout), change de réseau, et n'est pas fait pour garder une clé de trading. Donc :

- le **bot tourne sur un petit serveur** (VPS ~5 €/mois, idéalement près des validateurs Solana : Francfort, Amsterdam ou New York) ;
- **ton téléphone le pilote via Telegram** : notifications d'achat/vente, bouton « Vendre tout », `/status`, `/stats`, `/pause`…

## Installation

```bash
# Sur le serveur (Node 22+)
# copie le dossier sur le serveur (scp, archive...), puis :
cd memecoin-sniper
npm install
cp .env.example .env      # puis édite .env
npm test                  # 26 tests de la stratégie
npm start                 # démarre en paper
```

Ou avec Docker : `docker compose up -d --build` (les données restent dans `./data`).

### Telegram (5 minutes)
1. Dans Telegram, ouvre **@BotFather** → `/newbot` → récupère le token → `TELEGRAM_BOT_TOKEN`.
2. Envoie un message à ton bot, puis ouvre `https://api.telegram.org/bot<TOKEN>/getUpdates` : le champ `chat.id` → `TELEGRAM_CHAT_ID`.
3. Seul ce chat peut donner des ordres ; les autres messages sont ignorés.

Commandes : `/status` `/positions` `/stats` `/rejets` `/params` `/pause` `/reprendre` `/vendre <symbole|mint>` `/toutvendre`.

### RPC
Prends un **RPC payant** (Helius, QuickNode, Triton…). Les contrôles anti-rug font ~5 à 25 appels par token candidat ; le RPC public te bloquera.

---

## Ce que fait le bot

### Données
- Flux temps réel **PumpPortal** (WebSocket unique) : créations, transactions, migrations.
- Tout l'état de marché (prix, bougies 1 min, VWAP, holders, acheteurs/vendeurs) est reconstruit à partir des transactions, **sans indicateur classique**.

### Filtres anti-rug (`src/safety/checks.ts`)
| Règle | Implémentation |
|---|---|
| Mint & freeze authority révoquées | lecture du compte mint |
| Pas de honeypot, taxe < 5 % | extensions Token-2022 (transferFee, transferHook, permanentDelegate, nonTransferable, état gelé par défaut, pausable) **+ test de vente empirique** : au moins 3 wallets (hors dev) ont déjà vendu avec succès |
| Liquidité ≥ 15 SOL, brûlée/verrouillée | SOL réels dans la courbe ; la courbe pump.fun et le pool PumpSwap issu de la migration ne permettent pas de retirer la liquidité. Les autres pools sont refusés. |
| Top 10 < 30 %, dev < 7 % | `getTokenLargestAccounts`, en excluant les comptes de programme (courbe, pool) |
| Bundles < 20 % | wallets ayant acheté dans le slot du lancement (+1) **et** wallets du top 10 financés par une même source (ou par le dev) |
| Dev sans rug | historique construit par le bot (`data/devs.json`) : rugs détectés, lanceurs en série (> 3 tokens/24 h) |

### Momentum, entrée, sortie, risque
Exactement ton cahier des charges (`src/strategy/entry.ts`, `src/strategy/exit.ts`, `src/risk/riskManager.ts`). Tous les seuils sont réglables dans `.env`.

Précisions :
- Le trailing stop de 30 % s'active dès que **TP1** est encaissé (il protège aussi la phase entre TP1 et TP2).
- Si le prix saute directement au-dessus de TP2, le bot vend 75 % d'un coup.
- Le time stop ne s'applique que si TP1 n'a pas été atteint.
- Une position n'est jamais reprise deux fois sur le même token.

## ⚠️ Deux contradictions dans la stratégie d'origine (et ce que j'ai fait)

**1. « ≥ 15 SOL de liquidité » et « pas après +100 % depuis le lancement ».**
Sur la courbe pump.fun, le prix est proportionnel au carré des SOL virtuels (30 au départ). À 15 SOL réels (45 virtuels), le prix est déjà **×2,25 (+125 %)**. Les deux règles ensemble = **zéro trade**.
→ Par défaut (`PUMP_REFERENCE=eligibility`), le +100 % se mesure depuis le moment où le token devient éligible (liquidité atteinte).

**2. « Sortie si la liquidité chute de plus de 20 % » et « stop loss −25/−30 % ».**
Sur une courbe x·y=k, les ventes ordinaires font baisser les SOL du pool : −20 % de SOL ≈ **−15 % de prix**. La règle remplacerait ton stop loss par un stop à −15 %.
→ Par défaut (`LIQUIDITY_DROP_MODE=depth`), le bot détecte un vrai **retrait de liquidité** (la profondeur √(x·y) du pool baisse). `raw` remet la règle littérale.

## Les frais : le vrai ennemi

Un aller-retour à prix constant coûte **≈ 7 %** dans la simulation : frais pump.fun (~1,25 % × 2), frais PumpPortal (0,5 % × 2), glissement/MEV (1,5 % × 2) et priority fees.
Les priority fees sont **fixes** : 0,001 SOL par aller-retour, c'est 1,3 % d'une mise de 0,075 SOL mais **13 %** d'une mise de 0,0075 SOL. Avec 0,75 % par trade, il faut **~10 SOL de capital** pour que ça ait un sens. Le bot t'avertit au démarrage.

## Méthode pour viser la rentabilité

1. **Paper 1 à 2 semaines** (`MODE=paper`, `RECORD_FEED=true`). Suis `/stats` sur Telegram.
2. **Regarde `/rejets`** : pourquoi le bot n'entre pas. Si une règle bloque tout, elle est peut-être trop stricte… ou elle te protège.
3. **Rejoue** le flux enregistré avec d'autres réglages, sans risque :
   ```bash
   npm run replay -- data/feed-2026-12-21.jsonl data/feed-2026-12-22.jsonl
   MIN_HOLDERS=80 PULLBACK_MIN_PCT=20 npm run replay -- data/feed-*.jsonl
   ```
   Méfie-toi du sur-ajustement : valide un réglage sur des jours que tu n'as pas utilisés pour le trouver.
4. **`npm run report`** : le passage en live n'est autorisé qu'avec ≥ 100 trades paper, une espérance > 0 et un profit factor ≥ 1,2.
5. **Live progressif** : `MODE=live`, wallet dédié, petit capital. Compare les résultats live au paper : l'écart = ton vrai coût d'exécution.

Ce que le paper ne capture pas bien : la concurrence des bots plus rapides (en partie via `PAPER_FAIL_RATE`), le sandwich MEV réel, et l'impact de *ton propre* achat sur les autres traders.

## Sécurité
- **Wallet dédié** avec seulement le capital de trading. Jamais ta clé principale.
- La clé reste sur le serveur : PumpPortal construit la transaction, elle est **signée localement**.
- `.env` et `data/` ne doivent jamais être partagés ni commités.
- Protège le serveur (clé SSH, pare-feu, mises à jour).

## Structure
```
src/
  index.ts              démarrage, garde-fou live
  engine.ts             orchestration entrée/sortie/persistance
  config.ts             tous les paramètres
  feed/pumpportal.ts    flux WebSocket
  market/tokenState.ts  prix, bougies, VWAP, holders, pullback
  safety/               anti-rug on-chain, historique des devs, contrôles enregistrés (replay)
  strategy/             décisions d'entrée et de sortie (fonctions pures, testées)
  risk/riskManager.ts   taille, max positions, stop jour, pause après pertes
  exec/                 paper (simulation pessimiste) et live (PumpPortal + Jito optionnel)
  telegram/bot.ts       pilotage mobile
scripts/report.ts       statistiques
scripts/replay.ts       backtest sur flux enregistré
test/                   tests (npm test)
```

## Limites connues
- Non testé contre le flux réel depuis l'environnement de développement : vérifie les premiers logs (format des messages PumpPortal, migrations PumpSwap).
- Les frais pump.fun évoluent : ajuste `PAPER_CURVE_FEE_PCT`.
- Le contrôle de financement commun peut regrouper à tort des wallets financés par un même exchange : le bot est alors plus prudent, pas moins.
- L'historique des devs démarre vide et s'enrichit avec le temps.
