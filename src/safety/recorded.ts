import type { TokenState } from '../market/tokenState.js';
import type { SafetyResult } from '../types.js';
import type { SafetyChecker } from './checks.js';

/**
 * Pour le replay : renvoie les résultats anti-rug enregistrés pendant le paper trading.
 * Si aucun contrôle n'a été enregistré pour ce token à ce moment-là, le token est refusé
 * (on ne peut pas inventer un résultat on-chain).
 */
export class RecordedSafetyChecker implements SafetyChecker {
  private byMint = new Map<string, SafetyResult[]>();

  add(r: SafetyResult) {
    const l = this.byMint.get(r.mint) ?? [];
    l.push(r);
    this.byMint.set(r.mint, l);
  }

  async check(s: TokenState, now: number): Promise<SafetyResult> {
    const l = this.byMint.get(s.mint) ?? [];
    // Résultat enregistré le plus récent, jusqu'à 30 s après l'instant demandé (latence RPC réelle)
    let best: SafetyResult | undefined;
    for (const r of l) if (r.ts <= now + 30_000 && (!best || r.ts > best.ts)) best = r;
    if (!best) return { mint: s.mint, ts: now, ok: false, reasons: ['pas de contrôle enregistré'], details: {} };
    return { ...best, ts: now };
  }
}
