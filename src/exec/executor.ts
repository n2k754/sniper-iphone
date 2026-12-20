import type { TokenState } from '../market/tokenState.js';

export interface BuyResult {
  tokens: number;
  /** SOL réellement dépensés (frais réseau et frais de protocole compris) */
  solSpent: number;
  signature?: string;
}

export interface SellResult {
  tokensSold: number;
  /** SOL réellement reçus (net de tous frais) */
  solReceived: number;
  signature?: string;
}

export interface Executor {
  readonly kind: 'paper' | 'live';
  readonly wallet?: string;
  /** null = transaction échouée (slippage dépassé, réseau...) */
  buy(s: TokenState, sol: number, slippagePct: number): Promise<BuyResult | null>;
  sell(s: TokenState, tokens: number, slippagePct: number, sellAll: boolean): Promise<SellResult | null>;
  balanceSol(): Promise<number | null>;
}
