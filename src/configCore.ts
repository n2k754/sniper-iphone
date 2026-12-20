/**
 * Tous les paramètres de la stratégie sont ici.
 * Les valeurs par défaut reprennent ton cahier des charges.
 * Chaque valeur peut être surchargée par une variable d'environnement (voir .env.example).
 */

/** Source des réglages : variables d'environnement (serveur) ou réglages enregistrés (navigateur) */
export type SettingsSource = (name: string) => string | undefined;

export function buildConfig(get: SettingsSource) {
function num(name: string, def: number): number {
  const v = get(name);
  if (v === undefined || v === '') return def;
  const n = Number(v);
  if (!Number.isFinite(n)) throw new Error(`Variable ${name} invalide: ${v}`);
  return n;
}
function bool(name: string, def: boolean): boolean {
  const v = get(name);
  if (v === undefined || v === '') return def;
  return ['1', 'true', 'yes', 'oui'].includes(v.toLowerCase());
}
function str(name: string, def = ''): string {
  const v = get(name);
  return v === undefined || v === '' ? def : v;
}

return {
  mode: (str('MODE', 'paper') as Mode),

  // ---------- Connexions ----------
  rpcUrl: str('RPC_URL', 'https://api.mainnet-beta.solana.com'),
  /** URL d'envoi des transactions (peut être un endpoint Jito / Helius Sender). Par défaut = rpcUrl */
  sendUrl: str('SEND_URL', str('RPC_URL', 'https://api.mainnet-beta.solana.com')),
  pumpPortalWs: str('PUMPPORTAL_WS', 'wss://pumpportal.fun/api/data'),
  pumpPortalTradeUrl: str('PUMPPORTAL_TRADE_URL', 'https://pumpportal.fun/api/trade-local'),
  /** Optionnelle. Certaines données (PumpSwap) peuvent nécessiter une clé côté PumpPortal. */
  pumpPortalApiKey: str('PUMPPORTAL_API_KEY'),
  /** Clé privée (base58) d'un wallet DÉDIÉ avec un petit solde. Jamais ta clé principale. */
  walletPrivateKey: str('WALLET_PRIVATE_KEY'),

  telegramToken: str('TELEGRAM_BOT_TOKEN'),
  /** Seul ce chat peut piloter le bot. */
  telegramChatId: str('TELEGRAM_CHAT_ID'),

  dataDir: str('DATA_DIR', './data'),
  recordFeed: bool('RECORD_FEED', true),

  // ---------- Filtres anti-rug ----------
  safety: {
    requireMintRevoked: true,
    requireFreezeRevoked: true,
    /** SOL réels dans la courbe / le pool */
    minLiquiditySol: num('MIN_LIQUIDITY_SOL', 15),
    maxTop10Pct: num('MAX_TOP10_PCT', 30),
    maxDevPct: num('MAX_DEV_PCT', 7),
    maxTaxPct: num('MAX_TAX_PCT', 5),
    maxBundlePct: num('MAX_BUNDLE_PCT', 20),
    /** Nombre de wallets distincts (hors dev) ayant vendu avec succès = test de vente empirique */
    minDistinctSellers: num('MIN_DISTINCT_SELLERS', 3),
    /** Rejeter les devs qui ont lancé trop de tokens récemment (lanceurs en série) */
    maxDevLaunches24h: num('MAX_DEV_LAUNCHES_24H', 3),
    /** Recherche des wallets financés par la même source (coûteux en RPC) */
    deepBundleCheck: bool('DEEP_BUNDLE_CHECK', true),
    /** Durée de validité d'un résultat de contrôle avant de le refaire */
    recheckMs: num('SAFETY_RECHECK_MS', 60_000),
  },

  // ---------- Momentum ----------
  momentum: {
    windowMs: 5 * 60_000,
    /** Le volume 5 min actuel doit dépasser celui mesuré il y a `volumeLookbackMs` */
    volumeLookbackMs: num('VOLUME_LOOKBACK_MS', 60_000),
    minBuyerSellerRatio: num('MIN_BUYER_SELLER_RATIO', 1.5),
    minHolders: num('MIN_HOLDERS', 50),
    holdersLookbackMs: num('HOLDERS_LOOKBACK_MS', 120_000),
    candleMs: 60_000,
  },

  // ---------- Entrée ----------
  entry: {
    maxTokenAgeMs: num('MAX_TOKEN_AGE_MIN', 30) * 60_000,
    pullbackMinPct: num('PULLBACK_MIN_PCT', 15),
    pullbackMaxPct: num('PULLBACK_MAX_PCT', 25),
    /** Rebond minimum depuis le creux du pullback pour confirmer la reprise */
    recoveryPct: num('RECOVERY_PCT', 5),
    maxPumpPct: num('MAX_PUMP_PCT', 100),
    /**
     * 'eligibility' : le +100 % se mesure depuis le prix au moment où le token est devenu éligible
     *                 (liquidité >= minimum). Recommandé, voir README.
     * 'launch'      : depuis le prix de lancement (incompatible avec 15 SOL de liquidité sur la courbe).
     */
    pumpReference: (str('PUMP_REFERENCE', 'eligibility') as 'eligibility' | 'launch'),
    slippagePct: num('SLIPPAGE_PCT', 12),
    priorityFeeSol: num('PRIORITY_FEE_SOL', 0.0005),
    jitoTipSol: num('JITO_TIP_SOL', 0),
  },

  // ---------- Sortie ----------
  exit: {
    stopLossPct: num('STOP_LOSS_PCT', 27),
    tp1Pct: num('TP1_PCT', 100),
    tp1SellFraction: 0.5,
    tp2Pct: num('TP2_PCT', 300),
    tp2SellFraction: 0.25,
    trailingPct: num('TRAILING_PCT', 30),
    timeStopMs: num('TIME_STOP_MIN', 18) * 60_000,
    timeStopMinGainPct: num('TIME_STOP_MIN_GAIN_PCT', 20),
    liquidityDropPct: num('LIQUIDITY_DROP_PCT', 20),
    /**
     * 'depth' : détecte un vrai retrait de liquidité (profondeur du pool sqrt(x*y) en baisse).
     *           Recommandé : sur une courbe x*y=k, les simples ventes font aussi baisser les SOL du pool.
     * 'raw'   : SOL dans le pool en baisse de plus de X %. Sur la courbe pump.fun, -20 % de SOL ≈ -15 % de prix,
     *           ce qui revient à un stop loss plus serré que STOP_LOSS_PCT.
     */
    liquidityDropMode: (str('LIQUIDITY_DROP_MODE', 'depth') as 'depth' | 'raw'),
    /** Un "gros holder" détient au moins ce % du supply */
    whalePct: num('WHALE_PCT', 2),
    /** ...et vend au moins cette fraction de sa position */
    whaleSellFraction: num('WHALE_SELL_FRACTION', 0.5),
    /** Sortie si plus aucune transaction depuis ce délai (prix non fiable) */
    staleMs: num('STALE_MS', 3 * 60_000),
    slippagePct: num('EXIT_SLIPPAGE_PCT', 15),
    emergencySlippagePct: num('EMERGENCY_SLIPPAGE_PCT', 25),
  },

  // ---------- Gestion du risque ----------
  risk: {
    /** Capital dédié en SOL (en paper : capital fictif). En live, le solde réel du wallet est utilisé s'il est plus petit. */
    capitalSol: num('CAPITAL_SOL', 10),
    riskPerTradePct: num('RISK_PER_TRADE_PCT', 0.75),
    maxOpenPositions: num('MAX_OPEN_POSITIONS', 5),
    dailyStopPct: num('DAILY_STOP_PCT', 5),
    maxConsecutiveLosses: num('MAX_CONSECUTIVE_LOSSES', 5),
    pauseAfterLossesMs: num('PAUSE_AFTER_LOSSES_MIN', 120) * 60_000,
    /** SOL laissé de côté pour payer les frais */
    feeReserveSol: num('FEE_RESERVE_SOL', 0.05),
  },

  // ---------- Simulation (paper) ----------
  paper: {
    /** Frais de la courbe pump.fun (approximatif, les frais du protocole évoluent) */
    curveFeePct: num('PAPER_CURVE_FEE_PCT', 1.25),
    /** Frais PumpPortal sur l'API trade-local */
    apiFeePct: num('PAPER_API_FEE_PCT', 0.5),
    /** Glissement défavorable supplémentaire : latence, MEV / sandwich */
    extraSlippagePct: num('PAPER_EXTRA_SLIPPAGE_PCT', 1.5),
    /** Probabilité qu'une transaction échoue (concurrence, slippage dépassé) */
    failRate: num('PAPER_FAIL_RATE', 0.1),
  },

  // ---------- Garde-fou avant le passage en live ----------
  liveGate: {
    enabled: bool('LIVE_GATE', true),
    minPaperTrades: num('LIVE_GATE_MIN_TRADES', 100),
  },

  // ---------- Surveillance ----------
  watch: {
    maxWatched: num('MAX_WATCHED', 300),
    /** Abandon d'un token s'il a moins de N transactions après `minActivityAfterMs` */
    minTradesEarly: num('MIN_TRADES_EARLY', 15),
    minActivityAfterMs: num('MIN_ACTIVITY_AFTER_MS', 4 * 60_000),
  },
};
}

export type Mode = 'paper' | 'live';
export type Config = ReturnType<typeof buildConfig>;

/** Réserves virtuelles initiales d'une courbe pump.fun */
export const PUMP_INITIAL_VSOL = 30;
export const PUMP_INITIAL_VTOKENS = 1_073_000_000;
export const PUMP_TOTAL_SUPPLY = 1_000_000_000;
