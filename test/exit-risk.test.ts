import assert from 'node:assert/strict';
import { test } from 'node:test';
import { TokenState } from '../src/market/tokenState.js';
import { RiskManager } from '../src/risk/riskManager.js';
import { applySell, evaluateExit } from '../src/strategy/exit.js';
import type { ClosedTrade, Position } from '../src/types.js';
import { cfg, createEvent, Stream, T0 } from './helpers.js';

/** Token à vSol=50, position ouverte au prix spot à T0+10 min */
function setup() {
  const s = new TokenState(createEvent(), 15);
  const st = new Stream();
  let ts = T0;
  while (st.vSol < 50) s.onTrade(st.trade((ts += 2_000), Math.min(50, st.vSol + 1)));
  const openedAt = ts;
  const pos: Position = {
    id: 'p', mint: 'MINT', symbol: 'TST', mode: 'paper', openedAt, entryPrice: s.price, costSol: 0.1,
    initialTokens: 0.1 / s.price, tokens: 0.1 / s.price, realizedSol: 0, highestPrice: s.price,
    tp1Done: false, tp2Done: false, entryLiquiditySol: s.liquiditySol, liqPool: 'pump', entryDepth: s.depth, creator: 'DEV', whales: [], sells: [],
  };
  return { s, st, pos, ts };
}
/**
 * Fait bouger le prix vers `target` par petites transactions de wallets différents
 * (chaque vendeur détient 1 % du supply : pas un "gros holder").
 */
let seq = 0;
function moveTo(s: TokenState, st: Stream, ts: number, target: number) {
  while (Math.abs(st.vSol - target) > 1e-9) {
    const step = Math.sign(target - st.vSol) * Math.min(0.3, Math.abs(target - st.vSol));
    const w = `m${++seq}`;
    if (step < 0) {
      st.balances.set(w, 10_000_000);
      s.balances.set(w, 10_000_000);
    }
    s.onTrade(st.trade(ts, st.vSol + step, w));
  }
}

/** vSol qui donne `mult` fois le prix d'entrée (prix ∝ vSol²) */
const vFor = (mult: number) => 50 * Math.sqrt(mult);

test('stop loss à -27 %', () => {
  const { s, st, pos, ts } = setup();
  moveTo(s, st, ts + 1000, vFor(0.85));
  assert.equal(evaluateExit(pos, s, ts + 1000, cfg), null);
  moveTo(s, st, ts + 2000, vFor(0.72));
  assert.equal(evaluateExit(pos, s, ts + 2000, cfg)?.reason, 'stop_loss');
});

test('TP1 (50 %) puis TP2 (25 %) puis trailing 30 % sur le reste', () => {
  const { s, st, pos, ts } = setup();
  moveTo(s, st, ts + 1000, vFor(2.05));
  const a1 = evaluateExit(pos, s, ts + 1000, cfg)!;
  assert.equal(a1.reason, 'tp1');
  assert.ok(Math.abs(a1.tokens - pos.initialTokens * 0.5) < 1e-6);
  applySell(pos, a1, a1.tokens, 0.1, ts + 1000);

  moveTo(s, st, ts + 2000, vFor(4.1));
  const a2 = evaluateExit(pos, s, ts + 2000, cfg)!;
  assert.equal(a2.reason, 'tp2');
  assert.ok(Math.abs(a2.tokens - pos.initialTokens * 0.25) < 1e-6);
  applySell(pos, a2, a2.tokens, 0.1, ts + 2000);

  moveTo(s, st, ts + 3000, vFor(6));
  assert.equal(evaluateExit(pos, s, ts + 3000, cfg), null);
  moveTo(s, st, ts + 4000, vFor(6 * 0.69));
  const a3 = evaluateExit(pos, s, ts + 4000, cfg)!;
  assert.equal(a3.reason, 'trailing');
  assert.ok(Math.abs(a3.tokens - pos.initialTokens * 0.25) < 1e-6);
});

test('saut direct au-dessus de TP2 : 75 % vendus d’un coup', () => {
  const { s, st, pos, ts } = setup();
  moveTo(s, st, ts + 1000, vFor(4.5));
  const a = evaluateExit(pos, s, ts + 1000, cfg)!;
  assert.equal(a.reason, 'tp2');
  assert.ok(Math.abs(a.tokens - pos.initialTokens * 0.75) < 1e-6);
});

test('time stop après 18 min sous +20 %', () => {
  const { s, st, pos, ts } = setup();
  moveTo(s, st, ts + 17 * 60_000, vFor(1.1));
  assert.equal(evaluateExit(pos, s, ts + 17 * 60_000, cfg), null);
  moveTo(s, st, ts + 18 * 60_000, vFor(1.1));
  assert.equal(evaluateExit(pos, s, ts + 18 * 60_000, cfg)?.reason, 'time_stop');
});

test('sortie d’urgence : le dev vend', () => {
  const { s, st, pos, ts } = setup();
  s.onTrade(st.trade(ts + 1000, st.vSol - 0.1, 'DEV'));
  const a = evaluateExit(pos, s, ts + 1000, cfg)!;
  assert.equal(a.reason, 'dev_sell');
  assert.ok(a.emergency);
  assert.equal(a.tokens, pos.tokens);
});

test('sortie d’urgence : un gros holder vend plus de la moitié', () => {
  const { s, st, pos, ts } = setup();
  // WHALE achète 3 % du supply avant l'entrée
  st.balances.set('WHALE', 30_000_000);
  s.balances.set('WHALE', 30_000_000);
  pos.openedAt = ts;
  const ev = st.trade(ts + 1000, st.vSol - 0.6, 'WHALE');
  s.onTrade(ev);
  // Le flux réel donne newTokenBalance après la vente : forcer une vente de 60 %
  assert.equal(evaluateExit(pos, s, ts + 1000, cfg), null, 'petite vente = pas d’urgence');
  s.onTrade({ ...st.trade(ts + 2000, st.vSol - 5, 'WHALE'), newTokenBalance: 5_000_000 });
  assert.equal(evaluateExit(pos, s, ts + 2000, cfg)?.reason, 'whale_sell');
});

test('nos propres ventes ne déclenchent pas d’urgence', () => {
  const { s, st, pos, ts } = setup();
  st.balances.set('ME', 30_000_000);
  s.balances.set('ME', 30_000_000);
  s.onTrade({ ...st.trade(ts + 1000, st.vSol - 5, 'ME'), newTokenBalance: 0 });
  const a = evaluateExit(pos, s, ts + 1000, cfg, 'ME');
  assert.notEqual(a?.reason, 'whale_sell');
});

test('liquidité (mode depth) : des ventes normales ne déclenchent pas l’urgence', () => {
  const { s, st, pos, ts } = setup();
  moveTo(s, st, ts + 1000, 45.5); // SOL du pool -22 %, prix -17 %
  assert.equal(evaluateExit(pos, s, ts + 1000, cfg), null);
});

test('liquidité (mode depth) : retrait de liquidité du pool = urgence', () => {
  const { s, pos, ts } = setup();
  // Retrait de 30 % des deux réserves à prix constant (LP retirée)
  s.onTrade({ kind: 'trade', ts: ts + 1000, signature: 'x', mint: 'MINT', trader: 'Y', side: 'buy', tokenAmount: 1, solAmount: 0,
    newTokenBalance: 1, vSol: s.vSol * 0.7, vTokens: s.vTokens * 0.7, pool: 'pump' });
  assert.equal(evaluateExit(pos, s, ts + 1000, cfg)?.reason, 'liquidity_drop');
});

test('liquidité (mode raw) : -20 % de SOL dans le pool', () => {
  const { s, st, pos, ts } = setup();
  moveTo(s, st, ts + 1000, 45.5);
  const raw = { ...cfg, exit: { ...cfg.exit, liquidityDropMode: 'raw' as const } };
  assert.equal(evaluateExit(pos, s, ts + 1000, raw)?.reason, 'liquidity_drop');
});

const closed = (pnlSol: number): ClosedTrade => ({
  id: 'x', mint: 'm', symbol: 's', mode: 'paper', openedAt: T0, closedAt: T0, costSol: 0.1, proceedsSol: 0.1 + pnlSol, pnlSol, pnlPct: pnlSol * 1000, maxGainPct: 0, exitReasons: ['stop_loss'],
});

test('risque : taille de position et max 5 positions', () => {
  const r = new RiskManager(cfg);
  assert.ok(Math.abs(r.positionSize() - (cfg.risk.capitalSol * cfg.risk.riskPerTradePct) / 100) < 1e-12);
  assert.deepEqual(r.blockers(T0, 4, 0), []);
  assert.ok(r.blockers(T0, 5, 0).some((b) => b.includes('positions ouvertes')));
});

test('risque : pause après 5 pertes consécutives', () => {
  const r = new RiskManager(cfg);
  for (let i = 0; i < 5; i++) r.onClosed(closed(-0.001), T0);
  assert.ok(r.blockers(T0 + 1000, 0, 0).some((b) => b.includes('pertes consécutives')));
  assert.deepEqual(r.blockers(T0 + cfg.risk.pauseAfterLossesMs + 1, 0, 0), []);
});

test('risque : stop journalier à -5 %, levé le lendemain', () => {
  const r = new RiskManager(cfg);
  r.state.day = new Date(T0).toISOString().slice(0, 10);
  r.onClosed(closed(-0.3), T0);
  r.onClosed(closed(0.01), T0);
  r.onClosed(closed(-0.25), T0);
  assert.ok(r.blockers(T0, 0, 0).some((b) => b.includes('stop journalier')));
  assert.deepEqual(r.blockers(T0 + 86_400_000, 0, 0), []);
});
