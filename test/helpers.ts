import { config, PUMP_INITIAL_VSOL, PUMP_INITIAL_VTOKENS } from '../src/config.js';
import type { NewTokenEvent, SafetyResult, TradeEvent } from '../src/types.js';

export const cfg = structuredClone(config);
export const K = PUMP_INITIAL_VSOL * PUMP_INITIAL_VTOKENS;
export const T0 = Date.UTC(2026, 0, 1, 12, 0, 0);

let n = 0;
export const wallet = (p = 'w') => `${p}${++n}`;

export function createEvent(mint = 'MINT', creator = 'DEV', ts = T0): NewTokenEvent {
  const vSol = PUMP_INITIAL_VSOL + 1;
  const vTokens = K / vSol;
  return {
    kind: 'create', ts, signature: `sig-create-${mint}`, mint, creator, name: 'Test', symbol: 'TST',
    initialBuyTokens: PUMP_INITIAL_VTOKENS - vTokens, solAmount: 1, bondingCurveKey: 'CURVE', vTokens, vSol, marketCapSol: 0, pool: 'pump',
  };
}

/**
 * Générateur de flux : fait évoluer les réserves virtuelles de la courbe.
 * `toVSol` = niveau de SOL virtuels visé après la transaction.
 */
export class Stream {
  vSol: number;
  balances = new Map<string, number>();
  constructor(public mint = 'MINT', start = PUMP_INITIAL_VSOL + 1) {
    this.vSol = start;
  }
  trade(ts: number, toVSol: number, trader?: string): TradeEvent {
    const vTokensBefore = K / this.vSol;
    const vTokensAfter = K / toVSol;
    const side = toVSol >= this.vSol ? 'buy' : 'sell';
    const tokenAmount = Math.abs(vTokensBefore - vTokensAfter);
    const w = trader ?? wallet(side === 'buy' ? 'b' : 's');
    let bal = this.balances.get(w) ?? 0;
    bal = side === 'buy' ? bal + tokenAmount : Math.max(0, bal - tokenAmount);
    this.balances.set(w, bal);
    const solAmount = Math.abs(toVSol - this.vSol);
    this.vSol = toVSol;
    return {
      kind: 'trade', ts, signature: `sig-${ts}-${w}`, mint: this.mint, trader: w, side, tokenAmount, solAmount,
      newTokenBalance: bal, vTokens: vTokensAfter, vSol: toVSol, pool: 'pump',
    };
  }
  /** Prix pour un niveau de vSol */
  static price(vSol: number) {
    return (vSol * vSol) / K;
  }
}

export function okSafety(mint = 'MINT', ts = T0): SafetyResult {
  return { mint, ts, ok: true, reasons: [], details: { whales: [] } };
}

/**
 * Scénario type : lancement, montée progressive jusqu'à l'éligibilité, hausse,
 * pullback de ~20 %, puis reprise. Renvoie les événements et l'instant de la reprise.
 */
export function pullbackScenario(opts: { pullback?: number; peakVSol?: number } = {}) {
  const s = new Stream();
  const evs: TradeEvent[] = [];
  let ts = T0;
  // 60 acheteurs distincts sur 8 minutes : 31 -> 50 vSol
  for (let i = 0; i < 60; i++) {
    ts += 8_000;
    evs.push(s.trade(ts, 31 + (19 * (i + 1)) / 60));
  }
  // Quelques ventes de petits holders (test de vente empirique)
  const sellers = [...s.balances.keys()].slice(0, 4);
  for (const w of sellers) {
    ts += 3_000;
    evs.push(s.trade(ts, s.vSol - 0.05, w));
  }
  // Hausse vers le sommet
  const peak = opts.peakVSol ?? 58;
  while (s.vSol < peak) {
    ts += 4_000;
    evs.push(s.trade(ts, Math.min(peak, s.vSol + 0.6)));
  }
  // Pullback : prix ∝ vSol², donc vSol baisse de 1 - sqrt(1 - pb)
  const pb = opts.pullback ?? 0.2;
  const lowVSol = peak * Math.sqrt(1 - pb);
  const pbSellers = [...s.balances.keys()].slice(10, 14);
  let k = 0;
  while (s.vSol > lowVSol + 1e-9) {
    ts += 5_000;
    evs.push(s.trade(ts, Math.max(lowVSol, s.vSol - 0.8), pbSellers[k++ % pbSellers.length]));
  }
  // Reprise sur la minute suivante : nouveaux acheteurs
  const recoveryStart = ts;
  for (let i = 0; i < 20; i++) {
    ts += 3_000;
    evs.push(s.trade(ts, s.vSol + 0.2));
  }
  return { stream: s, events: evs, recoveryStart, end: ts };
}
