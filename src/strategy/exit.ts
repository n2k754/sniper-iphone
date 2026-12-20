import type { Config } from '../configCore.js';
import type { TokenState } from '../market/tokenState.js';
import type { ExitReason, Position } from '../types.js';

export interface ExitAction {
  reason: ExitReason;
  /** Nombre de tokens à vendre */
  tokens: number;
  /** true = sortie d'urgence : slippage élevé, tout vendre tout de suite */
  emergency: boolean;
  detail: string;
}

/**
 * Décide s'il faut vendre (et combien). Fonction pure, appelée à chaque transaction
 * sur le token et périodiquement par un timer.
 */
export function evaluateExit(pos: Position, s: TokenState, now: number, cfg: Config, selfWallet?: string): ExitAction | null {
  if (pos.tokens <= 0 || pos.closing) return null;
  const x = cfg.exit;
  const all = (reason: ExitReason, emergency: boolean, detail: string): ExitAction => ({ reason, tokens: pos.tokens, emergency, detail });

  // La liquidité de référence est remesurée si le token a migré vers un autre pool
  if (s.pool !== pos.liqPool) {
    pos.liqPool = s.pool;
    pos.entryLiquiditySol = s.liquiditySol;
    pos.entryDepth = s.depth;
  }

  // ---------- Sorties d'urgence ----------
  for (let i = s.sellLog.length - 1; i >= 0; i--) {
    const sl = s.sellLog[i];
    if (sl.ts <= pos.openedAt) break;
    if (sl.trader === selfWallet) continue; // nos propres ventes
    if (sl.trader === s.creator) return all('dev_sell', true, `le dev a vendu ${fmt(sl.tokens)} tokens`);
    const heldPct = (sl.balanceBefore / 1_000_000_000) * 100;
    const isWhale = pos.whales.includes(sl.trader) || heldPct >= x.whalePct;
    if (isWhale && sl.balanceBefore > 0 && sl.tokens / sl.balanceBefore >= x.whaleSellFraction) {
      return all('whale_sell', true, `gros holder ${short(sl.trader)} (${heldPct.toFixed(1)}%) a vendu ${((sl.tokens / sl.balanceBefore) * 100).toFixed(0)}%`);
    }
  }
  if (x.liquidityDropMode === 'raw' && pos.entryLiquiditySol > 0) {
    const drop = (1 - s.liquiditySol / pos.entryLiquiditySol) * 100;
    if (drop > x.liquidityDropPct) return all('liquidity_drop', true, `liquidité -${drop.toFixed(0)}%`);
  }
  if (x.liquidityDropMode === 'depth' && pos.entryDepth > 0) {
    const drop = (1 - s.depth / pos.entryDepth) * 100;
    if (drop > x.liquidityDropPct) return all('liquidity_drop', true, `liquidité retirée du pool (-${drop.toFixed(0)}%)`);
  }
  if (now - s.lastTradeTs > x.staleMs) return all('stale', true, 'plus aucune transaction');

  // ---------- Prix ----------
  const price = s.price;
  if (price > pos.highestPrice) pos.highestPrice = price;
  const gainPct = (price / pos.entryPrice - 1) * 100;

  if (gainPct <= -x.stopLossPct) return all('stop_loss', false, `${gainPct.toFixed(1)}%`);

  // Prises de profit (cumulées si le prix saute directement au-dessus de TP2)
  let frac = 0;
  let reason: ExitReason | null = null;
  if (!pos.tp1Done && gainPct >= x.tp1Pct) {
    frac += x.tp1SellFraction;
    reason = 'tp1';
  }
  if (!pos.tp2Done && gainPct >= x.tp2Pct) {
    frac += x.tp2SellFraction;
    reason = 'tp2';
  }
  if (reason) {
    const tokens = Math.min(pos.tokens, pos.initialTokens * frac);
    return { reason, tokens, emergency: false, detail: `+${gainPct.toFixed(0)}%` };
  }

  // Trailing stop sur le reste, une fois TP1 encaissé
  if (pos.tp1Done) {
    const fromHigh = (1 - price / pos.highestPrice) * 100;
    if (fromHigh >= x.trailingPct) return all('trailing', false, `-${fromHigh.toFixed(0)}% depuis le plus haut`);
  }

  // Time stop
  if (!pos.tp1Done && now - pos.openedAt >= x.timeStopMs && gainPct < x.timeStopMinGainPct) {
    return all('time_stop', false, `${((now - pos.openedAt) / 60_000).toFixed(0)} min à ${gainPct.toFixed(1)}%`);
  }
  return null;
}

/** Applique une vente exécutée à la position */
export function applySell(pos: Position, action: ExitAction, tokensSold: number, solReceived: number, now: number): void {
  pos.tokens = Math.max(0, pos.tokens - tokensSold);
  if (pos.tokens < pos.initialTokens * 1e-6) pos.tokens = 0;
  pos.realizedSol += solReceived;
  if (action.reason === 'tp1') pos.tp1Done = true;
  if (action.reason === 'tp2') {
    pos.tp1Done = true;
    pos.tp2Done = true;
  }
  pos.sells.push({ ts: now, reason: action.reason, tokens: tokensSold, sol: solReceived, price: tokensSold > 0 ? solReceived / tokensSold : 0 });
}

function fmt(n: number) {
  return n >= 1e6 ? `${(n / 1e6).toFixed(1)}M` : n >= 1e3 ? `${(n / 1e3).toFixed(0)}k` : n.toFixed(0);
}
function short(a: string) {
  return `${a.slice(0, 4)}…${a.slice(-4)}`;
}
