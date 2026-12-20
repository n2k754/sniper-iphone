import type { Config } from './configCore.js';
import type { Executor } from './exec/executor.js';
import { log } from './logger.js';
import { TokenState } from './market/tokenState.js';
import type { RiskManager } from './risk/riskManager.js';
import type { SafetyChecker } from './safety/checks.js';
import type { DevHistory } from './safety/devHistory.js';
import type { StoreLike as Store } from './store/types.js';
import { evaluateEntry, prefilter } from './strategy/entry.js';
import { applySell, evaluateExit, type ExitAction } from './strategy/exit.js';
import type { ClosedTrade, FeedEvent, Position, SafetyResult } from './types.js';

export interface Notifier {
  notify(text: string, buttons?: { text: string; data: string }[]): void;
}

export interface EngineOptions {
  now?: () => number;
  /** Attendre les contrôles anti-rug (mode replay, pour un résultat déterministe) */
  syncSafety?: boolean;
  subscribe?: (mints: string[]) => void;
  unsubscribe?: (mints: string[]) => void;
  /** Enregistrer le flux et les contrôles pour pouvoir les rejouer */
  record?: boolean;
  persist?: boolean;
}

interface Persisted {
  positions: Position[];
  risk: RiskManager['state'];
}

export class Engine {
  readonly tokens = new Map<string, TokenState>();
  readonly positions = new Map<string, Position>();
  private safety = new Map<string, SafetyResult>();
  private safetyRunning = new Set<string>();
  private entering = new Set<string>();
  private rejected = new Set<string>();
  private sellFailures = new Map<string, number>();
  readonly rejectStats = new Map<string, number>();
  readonly counters = { seen: 0, safetyChecks: 0, safetyPassed: 0, entries: 0, failedBuys: 0 };
  private now: () => number;

  constructor(
    private cfg: Config,
    private exec: Executor,
    private checker: SafetyChecker,
    readonly risk: RiskManager,
    private store: Store,
    private devs: DevHistory,
    private notifier: Notifier,
    private opts: EngineOptions = {},
  ) {
    this.now = opts.now ?? Date.now;
  }

  // ------------------------------------------------------------------ persistance
  restore(saved?: Persisted) {
    if (!saved) return;
    for (const p of saved.positions.filter((p) => p.mode === this.exec.kind)) {
      p.closing = false;
      this.positions.set(p.mint, p);
      const s = new TokenState(
        {
          kind: 'create', ts: p.openedAt, signature: '', mint: p.mint, creator: p.creator, name: p.symbol, symbol: p.symbol,
          initialBuyTokens: 0, solAmount: 0, bondingCurveKey: '', vTokens: 0, vSol: 0, marketCapSol: 0, pool: p.liqPool,
        },
        this.cfg.safety.minLiquiditySol,
      );
      s.priceKnown = false;
      s.lastTradeTs = this.now();
      s.traded = true;
      this.tokens.set(p.mint, s);
      this.opts.subscribe?.([p.mint]);
    }
    if (this.positions.size) log.info(`${this.positions.size} position(s) restaurée(s)`);
  }

  private save() {
    if (!this.opts.persist) return;
    const data: Persisted = { positions: [...this.positions.values()], risk: this.risk.state };
    this.store.writeJson(`state-${this.exec.kind}.json`, data);
  }

  // ------------------------------------------------------------------ flux
  async handle(ev: FeedEvent): Promise<void> {
    if (this.opts.record) this.store.append(`feed-${new Date(ev.ts).toISOString().slice(0, 10)}.jsonl`, ev);

    if (ev.kind === 'create') {
      this.counters.seen++;
      this.devs.onLaunch(ev.creator, ev.mint, ev.ts, ev.vSol && ev.vTokens ? ev.vSol / ev.vTokens : 0);
      if (this.tokens.size >= this.cfg.watch.maxWatched) return;
      this.tokens.set(ev.mint, new TokenState(ev, this.cfg.safety.minLiquiditySol));
      this.opts.subscribe?.([ev.mint]);
      return;
    }
    const s = this.tokens.get(ev.mint);
    if (!s) return;
    if (ev.kind === 'migration') {
      s.pool = ev.pool;
      s.migrated = true;
      return;
    }
    s.onTrade(ev);
    this.devs.onPrice(s.creator, s.mint, s.price, s.balances.get(s.creator) ?? 0);

    const pos = this.positions.get(ev.mint);
    if (pos) await this.checkExit(pos, s);
    else await this.maybeEnter(s);
  }

  /** Appelé régulièrement (toutes les ~2 s) : time stops, tokens inactifs, nettoyage */
  async tick(): Promise<void> {
    const now = this.now();
    for (const pos of [...this.positions.values()]) {
      const s = this.tokens.get(pos.mint);
      if (s) await this.checkExit(pos, s);
    }
    const drop: string[] = [];
    for (const [mint, s] of this.tokens) {
      if (this.positions.has(mint)) continue;
      const age = s.ageMs(now);
      const tooOld = age > this.cfg.entry.maxTokenAgeMs;
      const inactive = age > this.cfg.watch.minActivityAfterMs && s.tradeCount() < this.cfg.watch.minTradesEarly;
      if (tooOld || inactive || this.rejected.has(mint)) drop.push(mint);
    }
    for (const m of drop) {
      this.tokens.delete(m);
      this.safety.delete(m);
      this.rejected.delete(m);
    }
    if (drop.length) this.opts.unsubscribe?.(drop);
  }

  /**
   * Après une mise en veille (iOS suspend les pages en arrière-plan), les transactions manquées
   * faussent les indicateurs : on oublie les tokens surveillés et on attend un prix frais
   * pour les positions ouvertes avant toute décision de sortie.
   */
  onResume(gapMs: number) {
    const now = this.now();
    const drop: string[] = [];
    for (const [mint, s] of this.tokens) {
      if (this.positions.has(mint)) {
        s.priceKnown = false;
        s.lastTradeTs = now;
      } else drop.push(mint);
    }
    for (const m of drop) {
      this.tokens.delete(m);
      this.safety.delete(m);
    }
    if (drop.length) this.opts.unsubscribe?.(drop);
    this.notifier.notify(
      `⏸ Bot en veille pendant ${Math.round(gapMs / 1000)} s (écran éteint ou app quittée). ` +
        `${this.positions.size ? `${this.positions.size} position(s) reprise(s) au prochain prix.` : 'Surveillance relancée.'}`,
    );
  }

  // ------------------------------------------------------------------ entrée
  private async maybeEnter(s: TokenState) {
    const now = this.now();
    if (this.entering.has(s.mint) || this.rejected.has(s.mint)) return;
    if (prefilter(s, now, this.cfg).length) return;

    const sr = this.safety.get(s.mint);
    if (!sr || now - sr.ts > this.cfg.safety.recheckMs) {
      const p = this.runSafety(s);
      if (this.opts.syncSafety) await p;
      else return;
    }
    const decision = evaluateEntry(s, this.safety.get(s.mint), now, this.cfg);
    if (!decision.ok) {
      const key = decision.reasons[0]?.replace(/[\d.,+%-]+/g, '#') ?? '?';
      this.rejectStats.set(key, (this.rejectStats.get(key) ?? 0) + 1);
      return;
    }
    const blockers = this.risk.blockers(now, this.positions.size, this.exposure());
    if (blockers.length) {
      log.info(`Signal ${s.symbol} ignoré: ${blockers.join(', ')}`);
      return;
    }
    await this.open(s, decision.metrics);
  }

  private async runSafety(s: TokenState) {
    if (this.safetyRunning.has(s.mint)) return;
    this.safetyRunning.add(s.mint);
    try {
      this.counters.safetyChecks++;
      const r = await this.checker.check(s, this.now());
      this.safety.set(s.mint, r);
      if (this.opts.record) this.store.append(`feed-${new Date(r.ts).toISOString().slice(0, 10)}.jsonl`, { kind: 'safety', ...r });
      if (r.ok) this.counters.safetyPassed++;
      const d = r.details;
      // Échecs définitifs : inutile de recontrôler
      if (d.mintRevoked === false || d.freezeRevoked === false || (d.dangerousExtensions?.length ?? 0) > 0 || (d.taxPct ?? 0) > this.cfg.safety.maxTaxPct || (d.devRugs ?? 0) > 0) {
        this.rejected.add(s.mint);
      }
      log.debug(`anti-rug ${s.symbol}: ${r.ok ? 'OK' : r.reasons.join(' | ')}`);
    } finally {
      this.safetyRunning.delete(s.mint);
    }
  }

  private exposure(): number {
    let x = 0;
    for (const p of this.positions.values()) x += p.costSol - p.realizedSol > 0 ? p.costSol - p.realizedSol : 0;
    return x;
  }

  private async open(s: TokenState, metrics: Record<string, number>) {
    this.entering.add(s.mint);
    s.traded = true;
    try {
      const size = this.risk.positionSize();
      const res = await this.exec.buy(s, size, this.cfg.entry.slippagePct);
      if (!res) {
        this.counters.failedBuys++;
        log.info(`Achat raté ${s.symbol} (${s.mint})`);
        return;
      }
      const now = this.now();
      this.counters.entries++;
      const pos: Position = {
        id: `${s.mint.slice(0, 6)}-${now}`,
        mint: s.mint,
        symbol: s.symbol,
        mode: this.exec.kind,
        openedAt: now,
        entryPrice: res.solSpent / res.tokens,
        costSol: res.solSpent,
        initialTokens: res.tokens,
        tokens: res.tokens,
        realizedSol: 0,
        highestPrice: s.price,
        tp1Done: false,
        tp2Done: false,
        entryLiquiditySol: s.liquiditySol,
        liqPool: s.pool,
        entryDepth: s.depth,
        creator: s.creator,
        whales: this.safety.get(s.mint)?.details.whales ?? [],
        sells: [],
      };
      this.positions.set(s.mint, pos);
      this.save();
      const m = metrics;
      this.notifier.notify(
        `🟢 ACHAT ${this.exec.kind === 'paper' ? '(paper) ' : ''}${s.symbol}\n` +
          `${res.solSpent.toFixed(3)} SOL · âge ${m.ageMin.toFixed(0)} min · liq ${m.liquiditySol.toFixed(0)} SOL\n` +
          `holders ${m.holders} · acheteurs/vendeurs ${m.buyers}/${m.sellers} · pullback ${m.pullbackPct.toFixed(0)}%\n` +
          `https://pump.fun/coin/${s.mint}`,
        [{ text: '🔴 Vendre tout', data: `sell:${s.mint}` }],
      );
    } finally {
      this.entering.delete(s.mint);
    }
  }

  // ------------------------------------------------------------------ sortie
  private async checkExit(pos: Position, s: TokenState) {
    if (pos.closing || !s.priceKnown) return;
    const action = evaluateExit(pos, s, this.now(), this.cfg, this.exec.wallet);
    if (action) await this.executeSell(pos, s, action);
  }

  async manualSell(mint: string): Promise<string> {
    const pos = this.positions.get(mint) ?? [...this.positions.values()].find((p) => p.mint.startsWith(mint) || p.symbol.toLowerCase() === mint.toLowerCase());
    if (!pos) return 'Position introuvable';
    const s = this.tokens.get(pos.mint);
    if (!s) return 'Pas de données de marché pour ce token';
    if (pos.closing) return 'Vente déjà en cours';
    await this.executeSell(pos, s, { reason: 'manual', tokens: pos.tokens, emergency: true, detail: 'demande manuelle' });
    return this.positions.has(pos.mint) ? `Vente de ${pos.symbol} échouée, nouvel essai automatique` : `${pos.symbol} vendu`;
  }

  async sellAll(): Promise<string> {
    const out: string[] = [];
    for (const p of [...this.positions.values()]) out.push(await this.manualSell(p.mint));
    return out.join('\n') || 'Aucune position';
  }

  private async executeSell(pos: Position, s: TokenState, action: ExitAction) {
    pos.closing = true;
    try {
      const sellAll = action.tokens >= pos.tokens;
      const slip = action.emergency ? this.cfg.exit.emergencySlippagePct : this.cfg.exit.slippagePct;
      const res = await this.exec.sell(s, action.tokens, slip, sellAll);
      if (!res) {
        const n = (this.sellFailures.get(pos.mint) ?? 0) + 1;
        this.sellFailures.set(pos.mint, n);
        if (n === 3) this.notifier.notify(`⚠️ 3 ventes ratées sur ${pos.symbol} (${action.reason}). Nouvel essai en continu.`, [{ text: '🔴 Réessayer', data: `sell:${pos.mint}` }]);
        return;
      }
      this.sellFailures.delete(pos.mint);
      applySell(pos, action, res.tokensSold, res.solReceived, this.now());
      if (pos.tokens <= 0) this.close(pos, s);
      else {
        this.save();
        this.notifier.notify(`🟡 ${action.reason.toUpperCase()} ${pos.symbol} : ${res.tokensSold.toFixed(0)} tokens vendus pour ${res.solReceived.toFixed(3)} SOL (${action.detail})`);
      }
    } finally {
      pos.closing = false;
    }
  }

  private close(pos: Position, s: TokenState) {
    const now = this.now();
    const pnl = pos.realizedSol - pos.costSol;
    const t: ClosedTrade = {
      id: pos.id,
      mint: pos.mint,
      symbol: pos.symbol,
      mode: pos.mode,
      openedAt: pos.openedAt,
      closedAt: now,
      costSol: pos.costSol,
      proceedsSol: pos.realizedSol,
      pnlSol: pnl,
      pnlPct: (pnl / pos.costSol) * 100,
      maxGainPct: (pos.highestPrice / pos.entryPrice - 1) * 100,
      exitReasons: pos.sells.map((x) => x.reason),
    };
    this.positions.delete(pos.mint);
    this.risk.onClosed(t, now);
    this.store.append(`trades-${pos.mode}.jsonl`, t);
    this.save();
    const emoji = pnl >= 0 ? '✅' : '❌';
    this.notifier.notify(
      `${emoji} FERMÉ ${pos.symbol} : ${pnl >= 0 ? '+' : ''}${pnl.toFixed(4)} SOL (${t.pnlPct.toFixed(1)}%)\n` +
        `sorties : ${t.exitReasons.join(' → ')} · durée ${((now - pos.openedAt) / 60_000).toFixed(1)} min\n` +
        `capital : ${this.risk.state.equitySol.toFixed(3)} SOL`,
    );
    if (s.ageMs(now) > this.cfg.entry.maxTokenAgeMs) {
      this.tokens.delete(pos.mint);
      this.opts.unsubscribe?.([pos.mint]);
    }
  }

  // ------------------------------------------------------------------ affichage
  statusText(): string {
    const r = this.risk.state;
    const blockers = this.risk.blockers(this.now(), this.positions.size, this.exposure());
    return [
      `Mode : ${this.exec.kind.toUpperCase()}`,
      `Capital : ${r.equitySol.toFixed(3)} SOL · jour ${r.dayPnlSol >= 0 ? '+' : ''}${r.dayPnlSol.toFixed(4)} SOL`,
      `Positions : ${this.positions.size}/${this.cfg.risk.maxOpenPositions} · tokens surveillés : ${this.tokens.size}`,
      `Vus : ${this.counters.seen} · contrôles : ${this.counters.safetyChecks} (OK ${this.counters.safetyPassed}) · entrées : ${this.counters.entries} · achats ratés : ${this.counters.failedBuys}`,
      blockers.length ? `⛔ ${blockers.join(', ')}` : '✅ Prêt à trader',
    ].join('\n');
  }

  positionsText(): string {
    if (!this.positions.size) return 'Aucune position ouverte';
    const now = this.now();
    return [...this.positions.values()]
      .map((p) => {
        const s = this.tokens.get(p.mint);
        const price = s?.priceKnown ? s.price : p.entryPrice;
        const g = (price / p.entryPrice - 1) * 100;
        return `${p.symbol} ${g >= 0 ? '+' : ''}${g.toFixed(1)}% · ${((now - p.openedAt) / 60_000).toFixed(0)} min · ${p.tp1Done ? 'TP1✓ ' : ''}${p.tp2Done ? 'TP2✓ ' : ''}\n  ${p.mint}`;
      })
      .join('\n');
  }

  topRejects(n = 8): string {
    return [...this.rejectStats.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, n)
      .map(([k, v]) => `${v} × ${k}`)
      .join('\n');
  }
}
