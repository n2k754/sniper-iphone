import type { Config } from '../configCore.js';
import type { ClosedTrade } from '../types.js';

export interface RiskState {
  equitySol: number;
  day: string; // AAAA-MM-JJ (UTC)
  dayStartEquity: number;
  dayPnlSol: number;
  consecutiveLosses: number;
  pausedUntil: number;
  manualPause: boolean;
  haltedDay?: string;
}

const dayOf = (ts: number) => new Date(ts).toISOString().slice(0, 10);

export class RiskManager {
  state: RiskState;

  constructor(private cfg: Config, saved?: RiskState) {
    this.state = saved ?? {
      equitySol: cfg.risk.capitalSol,
      day: dayOf(Date.now()),
      dayStartEquity: cfg.risk.capitalSol,
      dayPnlSol: 0,
      consecutiveLosses: 0,
      pausedUntil: 0,
      manualPause: false,
    };
  }

  private rollDay(now: number) {
    const d = dayOf(now);
    if (d !== this.state.day) {
      this.state.day = d;
      this.state.dayStartEquity = this.state.equitySol;
      this.state.dayPnlSol = 0;
    }
  }

  /** Raisons qui empêchent d'ouvrir une position (vide = autorisé) */
  blockers(now: number, openPositions: number, openExposureSol: number): string[] {
    this.rollDay(now);
    const r: string[] = [];
    const s = this.state;
    if (s.manualPause) r.push('pause manuelle');
    if (s.haltedDay === s.day) r.push(`stop journalier atteint (-${this.cfg.risk.dailyStopPct}%)`);
    if (now < s.pausedUntil) r.push(`pause après ${this.cfg.risk.maxConsecutiveLosses} pertes consécutives (jusqu'à ${new Date(s.pausedUntil).toISOString().slice(11, 16)} UTC)`);
    if (openPositions >= this.cfg.risk.maxOpenPositions) r.push(`${openPositions} positions ouvertes (max ${this.cfg.risk.maxOpenPositions})`);
    const size = this.positionSize();
    if (openExposureSol + size > s.equitySol - this.cfg.risk.feeReserveSol) r.push('capital insuffisant');
    return r;
  }

  /** Taille d'une nouvelle position en SOL */
  positionSize(): number {
    return (this.state.equitySol * this.cfg.risk.riskPerTradePct) / 100;
  }

  /** À appeler quand une position est entièrement fermée */
  onClosed(t: ClosedTrade, now: number) {
    this.rollDay(now);
    const s = this.state;
    s.equitySol += t.pnlSol;
    s.dayPnlSol += t.pnlSol;
    if (t.pnlSol < 0) s.consecutiveLosses++;
    else s.consecutiveLosses = 0;

    if (s.consecutiveLosses >= this.cfg.risk.maxConsecutiveLosses) {
      s.pausedUntil = now + this.cfg.risk.pauseAfterLossesMs;
      s.consecutiveLosses = 0;
    }
    if (s.dayPnlSol <= -(s.dayStartEquity * this.cfg.risk.dailyStopPct) / 100) s.haltedDay = s.day;
  }

  /** En live : recaler le capital sur le solde réel du wallet s'il est plus petit */
  syncEquity(walletSol: number) {
    if (walletSol < this.state.equitySol) this.state.equitySol = walletSol;
  }
}
