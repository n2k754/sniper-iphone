import type { Config } from '../configCore.js';
import type { TokenState } from '../market/tokenState.js';
import { quoteBuy, quoteSell, spotPrice } from '../util/curve.js';
import type { BuyResult, Executor, SellResult } from './executor.js';

/**
 * Exécution simulée, volontairement pessimiste :
 * impact de prix réel calculé sur la courbe, frais du protocole, frais de l'API,
 * priority fee / tip, glissement supplémentaire (latence + MEV) et transactions ratées.
 */
export class PaperExecutor implements Executor {
  readonly kind = 'paper' as const;

  constructor(private cfg: Config, private rand: () => number = Math.random) {}

  private networkFee() {
    return this.cfg.entry.priorityFeeSol + this.cfg.entry.jitoTipSol + 0.000005;
  }

  async buy(s: TokenState, sol: number, slippagePct: number): Promise<BuyResult | null> {
    const p = this.cfg.paper;
    if (this.rand() < p.failRate) return null;
    const spot = spotPrice(s.vSol, s.vTokens);
    const net = sol * (1 - p.apiFeePct / 100);
    const tokens = quoteBuy(s.vSol, s.vTokens, net, p.curveFeePct) * (1 - p.extraSlippagePct / 100);
    const avg = sol / tokens;
    if ((avg / spot - 1) * 100 > slippagePct) return null; // la transaction échouerait on-chain
    return { tokens, solSpent: sol + this.networkFee() };
  }

  async sell(s: TokenState, tokens: number, slippagePct: number, _sellAll = false): Promise<SellResult | null> {
    const p = this.cfg.paper;
    if (this.rand() < p.failRate) return null;
    const spot = spotPrice(s.vSol, s.vTokens);
    const gross = quoteSell(s.vSol, s.vTokens, tokens, p.curveFeePct) * (1 - p.apiFeePct / 100) * (1 - p.extraSlippagePct / 100);
    const avg = gross / tokens;
    if ((1 - avg / spot) * 100 > slippagePct) return null;
    return { tokensSold: tokens, solReceived: Math.max(0, gross - this.networkFee()) };
  }

  async balanceSol() {
    return null;
  }
}
