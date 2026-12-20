import assert from 'node:assert/strict';
import { test } from 'node:test';
import { TokenState } from '../src/market/tokenState.js';
import { evaluateEntry } from '../src/strategy/entry.js';
import { quoteBuy, quoteSell } from '../src/util/curve.js';
import { cfg, createEvent, okSafety, pullbackScenario, Stream, T0 } from './helpers.js';

test('courbe : achat puis revente sans frais = aller-retour neutre', () => {
  const tokens = quoteBuy(40, 800_000_000, 1);
  const sol = quoteSell(40 + 1, 800_000_000 - tokens, tokens);
  assert.ok(Math.abs(sol - 1) < 1e-9);
});

test('courbe : 15 SOL réels = déjà +125 % depuis le lancement (conflit des règles)', () => {
  const ratio = Stream.price(45) / Stream.price(30);
  assert.ok(Math.abs(ratio - 2.25) < 1e-9);
});

test('état du token : holders, VWAP, bougies, éligibilité', () => {
  const s = new TokenState(createEvent(), 15);
  const st = new Stream();
  let ts = T0;
  for (let i = 0; i < 30; i++) s.onTrade(st.trade((ts += 10_000), st.vSol + 0.5));
  assert.equal(s.holderCount(), 31); // 30 acheteurs + dev
  assert.ok(s.eligibleAt !== undefined, 'liquidité >= 15 SOL atteinte');
  assert.ok(s.candles.length >= 5);
  assert.ok(s.vwap > 0 && s.vwap < s.price);
});

function run(opts?: Parameters<typeof pullbackScenario>[0]) {
  const sc = pullbackScenario(opts);
  const s = new TokenState(createEvent(), cfg.safety.minLiquiditySol);
  for (const e of sc.events) s.onTrade(e);
  return { s, d: evaluateEntry(s, okSafety('MINT', sc.end), sc.end, cfg), sc };
}

test('entrée : pullback de 20 % suivi d’une reprise = signal', () => {
  const { d } = run();
  assert.deepEqual(d.reasons, [], JSON.stringify(d.metrics));
  assert.ok(d.ok);
});

test('entrée refusée : pullback trop profond (35 %)', () => {
  const { d } = run({ pullback: 0.35 });
  assert.ok(d.reasons.some((r) => r.includes('trop profond')), d.reasons.join(';'));
});

test('entrée refusée : déjà plus de +100 % depuis l’éligibilité', () => {
  const { d } = run({ peakVSol: 75 });
  assert.ok(d.reasons.some((r) => r.startsWith('déjà +')), d.reasons.join(';'));
});

test('entrée refusée : contrôle anti-rug en échec', () => {
  const { s, sc } = run();
  const bad = { ...okSafety('MINT', sc.end), ok: false, reasons: ['top 10 = 45%'] };
  const d = evaluateEntry(s, bad, sc.end, cfg);
  assert.ok(d.reasons.includes('anti-rug: top 10 = 45%'));
});

test('entrée refusée : token de plus de 30 min', () => {
  const { s, sc } = run();
  const d = evaluateEntry(s, okSafety('MINT', sc.end + 31 * 60_000), sc.end + 31 * 60_000, cfg);
  assert.ok(d.reasons.includes('trop vieux'));
});
