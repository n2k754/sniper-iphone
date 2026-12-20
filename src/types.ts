export type Pool = 'pump' | 'pump-amm' | 'raydium' | string;

/** Création d'un token (message subscribeNewToken de PumpPortal) */
export interface NewTokenEvent {
  kind: 'create';
  ts: number;
  signature: string;
  mint: string;
  creator: string;
  name: string;
  symbol: string;
  initialBuyTokens: number;
  solAmount: number;
  bondingCurveKey: string;
  vTokens: number;
  vSol: number;
  marketCapSol: number;
  pool: Pool;
}

/** Transaction d'achat / vente (message subscribeTokenTrade) */
export interface TradeEvent {
  kind: 'trade';
  ts: number;
  signature: string;
  mint: string;
  trader: string;
  side: 'buy' | 'sell';
  tokenAmount: number;
  solAmount: number;
  /** Solde de tokens du trader après la transaction */
  newTokenBalance: number;
  vTokens?: number;
  vSol?: number;
  marketCapSol?: number;
  pool: Pool;
}

export interface MigrationEvent {
  kind: 'migration';
  ts: number;
  mint: string;
  pool: Pool;
}

export type FeedEvent = NewTokenEvent | TradeEvent | MigrationEvent;

export interface SafetyResult {
  mint: string;
  ts: number;
  ok: boolean;
  reasons: string[];
  details: {
    mintRevoked?: boolean;
    freezeRevoked?: boolean;
    tokenProgram?: string;
    taxPct?: number;
    dangerousExtensions?: string[];
    liquiditySol?: number;
    liquidityLocked?: boolean;
    top10Pct?: number;
    devPct?: number;
    bundlePct?: number;
    distinctSellers?: number;
    devRugs?: number;
    devLaunches24h?: number;
    /** wallets (hors pool) détenant >= whalePct au moment du contrôle */
    whales?: string[];
  };
}

export type ExitReason =
  | 'stop_loss'
  | 'tp1'
  | 'tp2'
  | 'trailing'
  | 'time_stop'
  | 'dev_sell'
  | 'whale_sell'
  | 'liquidity_drop'
  | 'stale'
  | 'manual';

export interface Position {
  id: string;
  mint: string;
  symbol: string;
  mode: 'paper' | 'live';
  openedAt: number;
  entryPrice: number; // SOL par token, prix effectif payé (frais compris)
  costSol: number; // SOL dépensés au total (frais compris)
  initialTokens: number;
  tokens: number; // tokens restants
  realizedSol: number; // SOL récupérés par les ventes partielles
  highestPrice: number;
  tp1Done: boolean;
  tp2Done: boolean;
  entryLiquiditySol: number;
  /** Pool sur lequel la liquidité de référence a été mesurée (elle est remesurée après migration) */
  liqPool: string;
  /** Profondeur du pool sqrt(SOL virtuels * tokens virtuels) à l'entrée */
  entryDepth: number;
  creator: string;
  whales: string[];
  closing?: boolean;
  sells: { ts: number; reason: ExitReason; tokens: number; sol: number; price: number }[];
}

export interface ClosedTrade {
  id: string;
  mint: string;
  symbol: string;
  mode: 'paper' | 'live';
  openedAt: number;
  closedAt: number;
  costSol: number;
  proceedsSol: number;
  pnlSol: number;
  pnlPct: number;
  maxGainPct: number;
  exitReasons: ExitReason[];
}
