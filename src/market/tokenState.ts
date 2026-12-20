import { PUMP_INITIAL_VSOL, PUMP_INITIAL_VTOKENS, PUMP_TOTAL_SUPPLY } from '../configCore.js';
import type { NewTokenEvent, Pool, TradeEvent } from '../types.js';

export interface Candle {
  start: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volSol: number;
}

interface MiniTrade {
  ts: number;
  trader: string;
  side: 'buy' | 'sell';
  sol: number;
  tokens: number;
  price: number;
}

/**
 * État de marché d'un token, reconstruit uniquement à partir du flux de transactions.
 * Pas d'appel réseau ici : tout est déterministe, donc testable et rejouable.
 */
export class TokenState {
  readonly mint: string;
  readonly creator: string;
  readonly symbol: string;
  readonly name: string;
  readonly createdAt: number;
  readonly bondingCurveKey: string;
  pool: Pool;
  migrated = false;

  vSol: number;
  vTokens: number;
  price: number;
  readonly launchPrice: number;
  lastTradeTs: number;
  /** false pour une position restaurée tant qu'aucune transaction n'a donné le prix */
  priceKnown = true;

  readonly trades: MiniTrade[] = [];
  readonly balances = new Map<string, number>();
  readonly candles: Candle[] = [];
  private cumSol = 0;
  private cumTokens = 0;
  readonly holdersHistory: { ts: number; count: number }[] = [];
  readonly sellers = new Set<string>();
  /** Ventes par wallet depuis un instant donné (pour les sorties d'urgence) */
  readonly sellLog: { ts: number; trader: string; tokens: number; balanceBefore: number }[] = [];

  eligibleAt?: number;
  eligiblePrice?: number;
  /** Plus haut depuis l'éligibilité, et plus bas atteint depuis ce plus haut */
  swingHigh = 0;
  lowSinceHigh = 0;

  traded = false; // déjà acheté une fois -> on ne re-rentre pas
  /** signature -> wallet pour les premières transactions (détection des bundles par slot) */
  readonly earlySigs = new Map<string, string>();

  constructor(ev: NewTokenEvent, private minLiquiditySol: number) {
    this.mint = ev.mint;
    this.creator = ev.creator;
    this.symbol = ev.symbol;
    this.name = ev.name;
    this.createdAt = ev.ts;
    this.bondingCurveKey = ev.bondingCurveKey;
    this.pool = ev.pool || 'pump';
    this.vSol = ev.vSol || PUMP_INITIAL_VSOL;
    this.vTokens = ev.vTokens || PUMP_INITIAL_VTOKENS;
    this.launchPrice = PUMP_INITIAL_VSOL / PUMP_INITIAL_VTOKENS;
    this.price = this.vSol / this.vTokens;
    this.lastTradeTs = ev.ts;
    if (ev.initialBuyTokens > 0) this.balances.set(ev.creator, ev.initialBuyTokens);
    this.earlySigs.set(ev.signature, ev.creator);
    this.pushCandle(ev.ts, this.price, ev.solAmount);
    this.holdersHistory.push({ ts: ev.ts, count: this.holderCount() });
    this.updateEligibility(ev.ts);
  }

  /** SOL réels disponibles dans la courbe ou le pool */
  get liquiditySol(): number {
    return this.pool === 'pump' ? Math.max(0, this.vSol - PUMP_INITIAL_VSOL) : this.vSol;
  }

  /** Profondeur du pool : sqrt(k). Constante sur la courbe ; ne baisse que si de la liquidité est retirée */
  get depth(): number {
    return Math.sqrt(this.vSol * this.vTokens);
  }

  ageMs(now: number): number {
    return now - this.createdAt;
  }

  onTrade(t: TradeEvent): void {
    if (t.tokenAmount <= 0) return;
    if (t.pool && t.pool !== this.pool) {
      this.pool = t.pool;
      if (t.pool !== 'pump') this.migrated = true;
    }
    if (t.vSol && t.vTokens) {
      this.vSol = t.vSol;
      this.vTokens = t.vTokens;
      this.price = t.vSol / t.vTokens;
    } else {
      this.price = t.solAmount / t.tokenAmount;
    }
    this.lastTradeTs = t.ts;
    this.priceKnown = true;
    if (this.earlySigs.size < 300) this.earlySigs.set(t.signature, t.trader);

    const before = this.balances.get(t.trader) ?? 0;
    if (t.newTokenBalance > 0) this.balances.set(t.trader, t.newTokenBalance);
    else this.balances.delete(t.trader);

    if (t.side === 'sell') {
      if (t.trader !== this.creator) this.sellers.add(t.trader);
      this.sellLog.push({ ts: t.ts, trader: t.trader, tokens: t.tokenAmount, balanceBefore: before || t.tokenAmount + t.newTokenBalance });
    }

    this.trades.push({ ts: t.ts, trader: t.trader, side: t.side, sol: t.solAmount, tokens: t.tokenAmount, price: this.price });
    this.cumSol += t.solAmount;
    this.cumTokens += t.tokenAmount;
    this.pushCandle(t.ts, this.price, t.solAmount);

    const last = this.holdersHistory[this.holdersHistory.length - 1];
    const count = this.holderCount();
    if (!last || t.ts - last.ts >= 5_000) this.holdersHistory.push({ ts: t.ts, count });
    else last.count = count;

    this.updateEligibility(t.ts);
    this.updateSwing();
  }

  private updateEligibility(ts: number) {
    if (this.eligibleAt === undefined && this.liquiditySol >= this.minLiquiditySol) {
      this.eligibleAt = ts;
      this.eligiblePrice = this.price;
      this.swingHigh = this.price;
      this.lowSinceHigh = this.price;
    }
  }

  private updateSwing() {
    if (this.eligibleAt === undefined) return;
    if (this.price > this.swingHigh) {
      this.swingHigh = this.price;
      this.lowSinceHigh = this.price;
    } else if (this.price < this.lowSinceHigh) {
      this.lowSinceHigh = this.price;
    }
  }

  private pushCandle(ts: number, price: number, volSol: number) {
    const start = Math.floor(ts / 60_000) * 60_000;
    const c = this.candles[this.candles.length - 1];
    if (c && c.start === start) {
      c.high = Math.max(c.high, price);
      c.low = Math.min(c.low, price);
      c.close = price;
      c.volSol += volSol;
    } else {
      const open = c ? c.close : price;
      this.candles.push({ start, open, high: Math.max(open, price), low: Math.min(open, price), close: price, volSol });
    }
  }

  holderCount(): number {
    let n = 0;
    for (const b of this.balances.values()) if (b > 0) n++;
    return n;
  }

  holdersAt(ts: number): number {
    let v = this.holdersHistory[0]?.count ?? 0;
    for (const h of this.holdersHistory) {
      if (h.ts > ts) break;
      v = h.count;
    }
    return v;
  }

  /** VWAP depuis le lancement = SOL échangés / tokens échangés */
  get vwap(): number {
    return this.cumTokens > 0 ? this.cumSol / this.cumTokens : this.price;
  }

  /** Volume (SOL) sur la fenêtre ]t - windowMs, t] */
  volume(t: number, windowMs: number): number {
    let v = 0;
    for (let i = this.trades.length - 1; i >= 0; i--) {
      const tr = this.trades[i];
      if (tr.ts > t) continue;
      if (tr.ts <= t - windowMs) break;
      v += tr.sol;
    }
    return v;
  }

  /** Wallets acheteurs uniques / vendeurs uniques sur la fenêtre */
  buyerSellerRatio(t: number, windowMs: number): { buyers: number; sellers: number; ratio: number } {
    const b = new Set<string>();
    const s = new Set<string>();
    for (let i = this.trades.length - 1; i >= 0; i--) {
      const tr = this.trades[i];
      if (tr.ts > t) continue;
      if (tr.ts <= t - windowMs) break;
      (tr.side === 'buy' ? b : s).add(tr.trader);
    }
    const ratio = s.size === 0 ? (b.size > 0 ? Infinity : 0) : b.size / s.size;
    return { buyers: b.size, sellers: s.size, ratio };
  }

  /** % du supply total détenu par un wallet (vu par le flux) */
  pctOfSupply(wallet: string): number {
    return ((this.balances.get(wallet) ?? 0) / PUMP_TOTAL_SUPPLY) * 100;
  }

  /** Top N détenteurs vus dans le flux (hors pool, la courbe n'apparaît pas comme trader) */
  topHolders(n: number): { wallet: string; pct: number }[] {
    return [...this.balances.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, n)
      .map(([wallet, bal]) => ({ wallet, pct: (bal / PUMP_TOTAL_SUPPLY) * 100 }));
  }

  /** Dernière bougie clôturée avant `now` */
  lastClosedCandle(now: number): Candle | undefined {
    const curStart = Math.floor(now / 60_000) * 60_000;
    for (let i = this.candles.length - 1; i >= 0; i--) if (this.candles[i].start < curStart) return this.candles[i];
    return undefined;
  }

  tradeCount(): number {
    return this.trades.length;
  }
}
