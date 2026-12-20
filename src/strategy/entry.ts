import type { Config } from '../configCore.js';
import type { TokenState } from '../market/tokenState.js';
import type { SafetyResult } from '../types.js';

export interface EntryDecision {
  ok: boolean;
  /** Raisons du refus (vide si ok) : sert à comprendre et régler la stratégie */
  reasons: string[];
  metrics: Record<string, number>;
}

/** Conditions de marché "bon marché" à vérifier avant de lancer les contrôles on-chain coûteux */
export function prefilter(s: TokenState, now: number, cfg: Config): string[] {
  const r: string[] = [];
  if (s.traded) r.push('déjà tradé');
  if (s.ageMs(now) > cfg.entry.maxTokenAgeMs) r.push('trop vieux');
  if (s.eligibleAt === undefined) r.push(`liquidité < ${cfg.safety.minLiquiditySol} SOL`);
  if (s.holderCount() < cfg.momentum.minHolders) r.push(`holders < ${cfg.momentum.minHolders}`);
  return r;
}

/** Décision d'entrée complète (momentum + pullback + garde-fous). Fonction pure. */
export function evaluateEntry(s: TokenState, safety: SafetyResult | undefined, now: number, cfg: Config): EntryDecision {
  const reasons = prefilter(s, now, cfg);
  const m = cfg.momentum;
  const e = cfg.entry;

  if (!safety) reasons.push('contrôles anti-rug non faits');
  else if (!safety.ok) reasons.push(...safety.reasons.map((x) => `anti-rug: ${x}`));
  else if (now - safety.ts > cfg.safety.recheckMs) reasons.push('contrôles anti-rug périmés');

  // --- Momentum ---
  const vol = s.volume(now, m.windowMs);
  const volBefore = s.volume(now - m.volumeLookbackMs, m.windowMs);
  if (!(vol > volBefore)) reasons.push('volume 5 min pas en hausse');

  const bs = s.buyerSellerRatio(now, m.windowMs);
  if (bs.ratio < m.minBuyerSellerRatio) reasons.push(`ratio acheteurs/vendeurs ${bs.ratio.toFixed(2)} < ${m.minBuyerSellerRatio}`);

  const holders = s.holderCount();
  const holdersBefore = s.holdersAt(now - m.holdersLookbackMs);
  if (!(holders > holdersBefore)) reasons.push('holders pas en croissance');

  if (!(s.price > s.vwap)) reasons.push('prix sous le VWAP');

  // --- Pas après un pump trop fort ---
  const ref = e.pumpReference === 'launch' ? s.launchPrice : s.eligiblePrice ?? s.launchPrice;
  const pumpPct = (s.price / ref - 1) * 100;
  if (pumpPct > e.maxPumpPct) reasons.push(`déjà +${pumpPct.toFixed(0)}% (> ${e.maxPumpPct}%)`);

  // --- Pullback 15-25 % puis reprise ---
  const pullbackPct = s.swingHigh > 0 ? ((s.swingHigh - s.lowSinceHigh) / s.swingHigh) * 100 : 0;
  const recoveryPct = s.lowSinceHigh > 0 ? (s.price / s.lowSinceHigh - 1) * 100 : 0;
  if (pullbackPct < e.pullbackMinPct) reasons.push(`pas de pullback (${pullbackPct.toFixed(1)}%)`);
  else if (pullbackPct > e.pullbackMaxPct) reasons.push(`pullback trop profond (${pullbackPct.toFixed(1)}%)`);
  else {
    if (recoveryPct < e.recoveryPct) reasons.push(`reprise insuffisante (+${recoveryPct.toFixed(1)}%)`);
    const lc = s.lastClosedCandle(now);
    if (lc && !(s.price > lc.close)) reasons.push('pas de reprise sur la bougie 1 min');
  }

  return {
    ok: reasons.length === 0,
    reasons,
    metrics: {
      ageMin: s.ageMs(now) / 60_000,
      liquiditySol: s.liquiditySol,
      vol5m: vol,
      vol5mBefore: volBefore,
      buyers: bs.buyers,
      sellers: bs.sellers,
      holders,
      holdersBefore,
      price: s.price,
      vwap: s.vwap,
      pumpPct,
      pullbackPct,
      recoveryPct,
    },
  };
}
