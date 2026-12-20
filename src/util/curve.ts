/**
 * Mathématiques d'un pool à produit constant (bonding curve pump.fun et pool PumpSwap).
 * x = SOL virtuels, y = tokens virtuels, x * y = k.
 * Les montants sont en unités "humaines" (SOL, tokens), pas en lamports.
 */

export function spotPrice(vSol: number, vTokens: number): number {
  return vSol / vTokens;
}

/** Tokens reçus pour `solIn` SOL (après déduction des frais en %) */
export function quoteBuy(vSol: number, vTokens: number, solIn: number, feePct = 0): number {
  const net = solIn * (1 - feePct / 100);
  const k = vSol * vTokens;
  const newVSol = vSol + net;
  const newVTokens = k / newVSol;
  return vTokens - newVTokens;
}

/** SOL reçus pour `tokensIn` tokens vendus (après frais) */
export function quoteSell(vSol: number, vTokens: number, tokensIn: number, feePct = 0): number {
  const k = vSol * vTokens;
  const newVTokens = vTokens + tokensIn;
  const newVSol = k / newVTokens;
  return (vSol - newVSol) * (1 - feePct / 100);
}

/** Impact de prix en % d'un achat de `solIn` */
export function buyImpactPct(vSol: number, vTokens: number, solIn: number): number {
  const p0 = spotPrice(vSol, vTokens);
  const tokens = quoteBuy(vSol, vTokens, solIn);
  const avg = solIn / tokens;
  return (avg / p0 - 1) * 100;
}
