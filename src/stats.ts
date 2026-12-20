import type { ClosedTrade } from './types.js';

export interface Stats {
  trades: number;
  wins: number;
  winRate: number;
  pnlSol: number;
  avgWinPct: number;
  avgLossPct: number;
  /** Gain moyen par trade en % de la mise : > 0 = stratégie gagnante après frais */
  expectancyPct: number;
  profitFactor: number;
  maxDrawdownSol: number;
  bestPct: number;
  worstPct: number;
  byExit: Record<string, { n: number; pnlSol: number }>;
}

export function computeStats(trades: ClosedTrade[]): Stats {
  const wins = trades.filter((t) => t.pnlSol > 0);
  const losses = trades.filter((t) => t.pnlSol <= 0);
  const sum = (a: number[]) => a.reduce((x, y) => x + y, 0);
  const avg = (a: number[]) => (a.length ? sum(a) / a.length : 0);
  const grossWin = sum(wins.map((t) => t.pnlSol));
  const grossLoss = -sum(losses.map((t) => t.pnlSol));

  let peak = 0;
  let eq = 0;
  let mdd = 0;
  for (const t of [...trades].sort((a, b) => a.closedAt - b.closedAt)) {
    eq += t.pnlSol;
    peak = Math.max(peak, eq);
    mdd = Math.max(mdd, peak - eq);
  }

  const byExit: Stats['byExit'] = {};
  for (const t of trades) {
    const k = t.exitReasons[t.exitReasons.length - 1] ?? '?';
    byExit[k] ??= { n: 0, pnlSol: 0 };
    byExit[k].n++;
    byExit[k].pnlSol += t.pnlSol;
  }

  return {
    trades: trades.length,
    wins: wins.length,
    winRate: trades.length ? (wins.length / trades.length) * 100 : 0,
    pnlSol: sum(trades.map((t) => t.pnlSol)),
    avgWinPct: avg(wins.map((t) => t.pnlPct)),
    avgLossPct: avg(losses.map((t) => t.pnlPct)),
    expectancyPct: avg(trades.map((t) => t.pnlPct)),
    profitFactor: grossLoss > 0 ? grossWin / grossLoss : grossWin > 0 ? Infinity : 0,
    maxDrawdownSol: mdd,
    bestPct: trades.length ? Math.max(...trades.map((t) => t.pnlPct)) : 0,
    worstPct: trades.length ? Math.min(...trades.map((t) => t.pnlPct)) : 0,
    byExit,
  };
}

export function statsText(s: Stats): string {
  if (!s.trades) return 'Aucun trade clôturé pour le moment.';
  const lines = [
    `Trades : ${s.trades} · gagnants : ${s.wins} (${s.winRate.toFixed(1)}%)`,
    `P&L : ${s.pnlSol >= 0 ? '+' : ''}${s.pnlSol.toFixed(4)} SOL`,
    `Gain moyen : +${s.avgWinPct.toFixed(1)}% · perte moyenne : ${s.avgLossPct.toFixed(1)}%`,
    `Espérance par trade : ${s.expectancyPct >= 0 ? '+' : ''}${s.expectancyPct.toFixed(2)}% de la mise`,
    `Profit factor : ${Number.isFinite(s.profitFactor) ? s.profitFactor.toFixed(2) : '∞'} · drawdown max : ${s.maxDrawdownSol.toFixed(4)} SOL`,
    `Meilleur : +${s.bestPct.toFixed(0)}% · pire : ${s.worstPct.toFixed(0)}%`,
    'Par sortie finale :',
    ...Object.entries(s.byExit)
      .sort((a, b) => b[1].n - a[1].n)
      .map(([k, v]) => `  ${k} : ${v.n} trades, ${v.pnlSol >= 0 ? '+' : ''}${v.pnlSol.toFixed(4)} SOL`),
  ];
  return lines.join('\n');
}

/** Garde-fou avant le live : assez de trades paper ET espérance positive après frais */
export function liveGateVerdict(s: Stats, minTrades: number): { ok: boolean; why: string } {
  if (s.trades < minTrades) return { ok: false, why: `${s.trades}/${minTrades} trades paper seulement` };
  if (s.expectancyPct <= 0) return { ok: false, why: `espérance négative en paper (${s.expectancyPct.toFixed(2)}% par trade)` };
  if (s.profitFactor < 1.2) return { ok: false, why: `profit factor trop faible en paper (${s.profitFactor.toFixed(2)} < 1.2)` };
  return { ok: true, why: `${s.trades} trades, espérance +${s.expectancyPct.toFixed(2)}%, PF ${s.profitFactor.toFixed(2)}` };
}
