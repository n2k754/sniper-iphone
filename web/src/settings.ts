import { buildConfig, type Config } from '../../src/configCore.js';

const KEY = 'sniper-settings';

export type Settings = Record<string, string>;

export function loadSettings(): Settings {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? '{}') as Settings;
  } catch {
    return {};
  }
}

export function saveSettings(s: Settings) {
  localStorage.setItem(KEY, JSON.stringify(s));
}

/** Réglages propres au téléphone (moins de tokens surveillés, pas d'enregistrement du flux) */
const MOBILE_DEFAULTS: Settings = { MAX_WATCHED: '150', RECORD_FEED: 'false' };

export function configFrom(s: Settings): Config {
  return buildConfig((k) => (s[k] !== undefined && s[k] !== '' ? s[k] : MOBILE_DEFAULTS[k]));
}

export interface Field {
  key: string;
  label: string;
  get: (c: Config) => string | number | boolean;
  type?: 'number' | 'text' | 'secret' | 'bool' | 'select';
  options?: [string, string][];
  help?: string;
}

export const GROUPS: { title: string; fields: Field[] }[] = [
  {
    title: 'Connexion',
    fields: [
      { key: 'RPC_URL', label: 'URL du RPC Solana', type: 'text', get: (c) => c.rpcUrl, help: 'Crée une clé gratuite sur helius.dev et colle l’URL « Mainnet RPC ». Le RPC public bloque vite les contrôles anti-rug.' },
      { key: 'PUMPPORTAL_API_KEY', label: 'Clé PumpPortal (optionnel)', type: 'secret', get: (c) => c.pumpPortalApiKey },
    ],
  },
  {
    title: 'Capital et risque',
    fields: [
      { key: 'CAPITAL_SOL', label: 'Capital dédié (SOL)', get: (c) => c.risk.capitalSol, help: 'En paper : capital fictif. En live : plafonné au solde réel du wallet.' },
      { key: 'RISK_PER_TRADE_PCT', label: 'Mise par trade (% du capital)', get: (c) => c.risk.riskPerTradePct },
      { key: 'MAX_OPEN_POSITIONS', label: 'Positions ouvertes max', get: (c) => c.risk.maxOpenPositions },
      { key: 'DAILY_STOP_PCT', label: 'Arrêt du jour à -X %', get: (c) => c.risk.dailyStopPct },
      { key: 'MAX_CONSECUTIVE_LOSSES', label: 'Pause après N pertes de suite', get: (c) => c.risk.maxConsecutiveLosses },
      { key: 'PAUSE_AFTER_LOSSES_MIN', label: 'Durée de la pause (min)', get: (c) => c.risk.pauseAfterLossesMs / 60_000 },
    ],
  },
  {
    title: 'Filtres anti-rug',
    fields: [
      { key: 'MIN_LIQUIDITY_SOL', label: 'Liquidité min (SOL)', get: (c) => c.safety.minLiquiditySol },
      { key: 'MAX_TOP10_PCT', label: 'Top 10 holders max (%)', get: (c) => c.safety.maxTop10Pct },
      { key: 'MAX_DEV_PCT', label: 'Wallet du dev max (%)', get: (c) => c.safety.maxDevPct },
      { key: 'MAX_TAX_PCT', label: 'Taxe max (%)', get: (c) => c.safety.maxTaxPct },
      { key: 'MAX_BUNDLE_PCT', label: 'Bundles max (%)', get: (c) => c.safety.maxBundlePct },
      { key: 'MIN_DISTINCT_SELLERS', label: 'Test de vente : vendeurs distincts min', get: (c) => c.safety.minDistinctSellers },
      { key: 'MAX_DEV_LAUNCHES_24H', label: 'Lancements du dev max / 24 h', get: (c) => c.safety.maxDevLaunches24h },
      { key: 'DEEP_BUNDLE_CHECK', label: 'Recherche des wallets financés par la même source', type: 'bool', get: (c) => c.safety.deepBundleCheck },
    ],
  },
  {
    title: 'Momentum et entrée',
    fields: [
      { key: 'MIN_HOLDERS', label: 'Holders min', get: (c) => c.momentum.minHolders },
      { key: 'MIN_BUYER_SELLER_RATIO', label: 'Ratio acheteurs / vendeurs min', get: (c) => c.momentum.minBuyerSellerRatio },
      { key: 'MAX_TOKEN_AGE_MIN', label: 'Âge max du token (min)', get: (c) => c.entry.maxTokenAgeMs / 60_000 },
      { key: 'PULLBACK_MIN_PCT', label: 'Pullback min (%)', get: (c) => c.entry.pullbackMinPct },
      { key: 'PULLBACK_MAX_PCT', label: 'Pullback max (%)', get: (c) => c.entry.pullbackMaxPct },
      { key: 'RECOVERY_PCT', label: 'Reprise min après le creux (%)', get: (c) => c.entry.recoveryPct },
      { key: 'MAX_PUMP_PCT', label: 'Pas d’entrée après +X %', get: (c) => c.entry.maxPumpPct },
      {
        key: 'PUMP_REFERENCE', label: '+X % mesuré depuis', type: 'select', get: (c) => c.entry.pumpReference,
        options: [['eligibility', 'le moment où la liquidité min est atteinte'], ['launch', 'le lancement (bloque presque tout)']],
      },
      { key: 'SLIPPAGE_PCT', label: 'Slippage max à l’achat (%)', get: (c) => c.entry.slippagePct },
      { key: 'PRIORITY_FEE_SOL', label: 'Priority fee (SOL)', get: (c) => c.entry.priorityFeeSol },
    ],
  },
  {
    title: 'Sortie',
    fields: [
      { key: 'STOP_LOSS_PCT', label: 'Stop loss (-%)', get: (c) => c.exit.stopLossPct },
      { key: 'TP1_PCT', label: 'TP1 : vendre 50 % à +%', get: (c) => c.exit.tp1Pct },
      { key: 'TP2_PCT', label: 'TP2 : vendre 25 % à +%', get: (c) => c.exit.tp2Pct },
      { key: 'TRAILING_PCT', label: 'Trailing stop sous le plus haut (%)', get: (c) => c.exit.trailingPct },
      { key: 'TIME_STOP_MIN', label: 'Time stop (min)', get: (c) => c.exit.timeStopMs / 60_000 },
      { key: 'TIME_STOP_MIN_GAIN_PCT', label: 'Time stop si gain < %', get: (c) => c.exit.timeStopMinGainPct },
      { key: 'LIQUIDITY_DROP_PCT', label: 'Urgence : liquidité -%', get: (c) => c.exit.liquidityDropPct },
      {
        key: 'LIQUIDITY_DROP_MODE', label: 'Mesure de la liquidité', type: 'select', get: (c) => c.exit.liquidityDropMode,
        options: [['depth', 'retrait de liquidité du pool (recommandé)'], ['raw', 'SOL dans le pool (≈ stop à -15 %)']],
      },
      { key: 'EXIT_SLIPPAGE_PCT', label: 'Slippage max à la vente (%)', get: (c) => c.exit.slippagePct },
      { key: 'EMERGENCY_SLIPPAGE_PCT', label: 'Slippage max en urgence (%)', get: (c) => c.exit.emergencySlippagePct },
    ],
  },
  {
    title: 'Simulation (paper)',
    fields: [
      { key: 'PAPER_CURVE_FEE_PCT', label: 'Frais pump.fun (%)', get: (c) => c.paper.curveFeePct },
      { key: 'PAPER_API_FEE_PCT', label: 'Frais PumpPortal (%)', get: (c) => c.paper.apiFeePct },
      { key: 'PAPER_EXTRA_SLIPPAGE_PCT', label: 'Glissement latence + MEV (%)', get: (c) => c.paper.extraSlippagePct },
      { key: 'PAPER_FAIL_RATE', label: 'Taux de transactions ratées (0-1)', get: (c) => c.paper.failRate },
    ],
  },
];
