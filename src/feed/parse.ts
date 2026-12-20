import type { FeedEvent, NewTokenEvent, TradeEvent } from '../types.js';

/** Convertit un message brut PumpPortal en événement typé */
export function parseMessage(m: any, ts: number): FeedEvent | null {
  if (!m || typeof m !== 'object' || !m.mint) return null;
  if (m.txType === 'create') {
    const ev: NewTokenEvent = {
      kind: 'create',
      ts,
      signature: String(m.signature ?? ''),
      mint: m.mint,
      creator: m.traderPublicKey,
      name: String(m.name ?? ''),
      symbol: String(m.symbol ?? ''),
      initialBuyTokens: Number(m.initialBuy ?? 0),
      solAmount: Number(m.solAmount ?? 0),
      bondingCurveKey: m.bondingCurveKey,
      vTokens: Number(m.vTokensInBondingCurve ?? 0),
      vSol: Number(m.vSolInBondingCurve ?? 0),
      marketCapSol: Number(m.marketCapSol ?? 0),
      pool: m.pool ?? 'pump',
    };
    return ev;
  }
  if (m.txType === 'buy' || m.txType === 'sell') {
    const ev: TradeEvent = {
      kind: 'trade',
      ts,
      signature: String(m.signature ?? ''),
      mint: m.mint,
      trader: m.traderPublicKey,
      side: m.txType,
      tokenAmount: Number(m.tokenAmount ?? 0),
      solAmount: Number(m.solAmount ?? 0),
      newTokenBalance: Number(m.newTokenBalance ?? 0),
      vTokens: m.vTokensInBondingCurve != null ? Number(m.vTokensInBondingCurve) : undefined,
      vSol: m.vSolInBondingCurve != null ? Number(m.vSolInBondingCurve) : undefined,
      marketCapSol: m.marketCapSol != null ? Number(m.marketCapSol) : undefined,
      pool: m.pool ?? 'pump',
    };
    return ev;
  }
  if (m.txType === 'migrate' || m.txType === 'migration' || m.pool === 'pump-amm' && !m.txType) {
    return { kind: 'migration', ts, mint: m.mint, pool: m.pool ?? 'pump-amm' };
  }
  return null;
}
