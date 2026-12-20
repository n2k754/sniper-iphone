import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { Engine } from '../src/engine.js';
import { PaperExecutor } from '../src/exec/paper.js';
import { RiskManager } from '../src/risk/riskManager.js';
import { DevHistory } from '../src/safety/devHistory.js';
import { Store } from '../src/store/journal.js';
import type { ClosedTrade } from '../src/types.js';
import { cfg, createEvent, okSafety, pullbackScenario, T0 } from './helpers.js';

function makeEngine(checkOk = true) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'eng-'));
  const store = new Store(dir);
  const devs = new DevHistory(store);
  const risk = new RiskManager(cfg);
  let now = T0;
  const msgs: string[] = [];
  const checker = {
    check: async (s: { mint: string }, t: number) => (checkOk ? okSafety(s.mint, t) : { ...okSafety(s.mint, t), ok: false, reasons: ['bundles = 35%'] }),
  };
  const engine = new Engine(cfg, new PaperExecutor(cfg, () => 0.99), checker as any, risk, store, devs, { notify: (t) => msgs.push(t) }, {
    now: () => now,
    syncSafety: true,
  });
  return { engine, store, risk, msgs, setNow: (t: number) => (now = t), dir };
}

test('moteur : entrée sur le pullback puis TP1, TP2, trailing => trade gagnant', async () => {
  const { engine, store, risk, msgs, setNow } = makeEngine();
  await engine.handle(createEvent());
  const sc = pullbackScenario();
  for (const ev of sc.events) {
    setNow(ev.ts);
    await engine.handle(ev);
  }
  assert.equal(engine.positions.size, 1, msgs.join('\n') + '\n' + engine.topRejects());
  const pos = [...engine.positions.values()][0];
  const entryVSol = sc.stream.vSol;

  // Le prix monte à x5 (prix ∝ vSol²) puis retombe de 35 %
  let ts = sc.end;
  const path1 = [1.5, 2.2, 3, 4.2, 5].map((m) => entryVSol * Math.sqrt(m));
  for (const v of path1) {
    while (sc.stream.vSol < v) {
      ts += 2000;
      setNow(ts);
      await engine.handle(sc.stream.trade(ts, Math.min(v, sc.stream.vSol + 0.5)));
    }
  }
  assert.ok(pos.tp1Done && pos.tp2Done, 'TP1 et TP2 encaissés');
  const target = sc.stream.vSol * Math.sqrt(0.65);
  const sellers = [...sc.stream.balances.keys()].filter((w) => w.startsWith('b')).slice(20);
  let i = 0;
  while (engine.positions.size && sc.stream.vSol > target) {
    ts += 2000;
    setNow(ts);
    await engine.handle(sc.stream.trade(ts, sc.stream.vSol - 0.3, sellers[i++ % sellers.length]));
  }
  assert.equal(engine.positions.size, 0);
  const trades = store.readLines<ClosedTrade>('trades-paper.jsonl');
  assert.equal(trades.length, 1);
  assert.deepEqual(trades[0].exitReasons, ['tp1', 'tp2', 'trailing']);
  assert.ok(trades[0].pnlSol > 0);
  assert.ok(risk.state.equitySol > cfg.risk.capitalSol);
});

test('moteur : pas d’entrée si les contrôles anti-rug échouent', async () => {
  const { engine, setNow } = makeEngine(false);
  await engine.handle(createEvent());
  for (const ev of pullbackScenario().events) {
    setNow(ev.ts);
    await engine.handle(ev);
  }
  assert.equal(engine.positions.size, 0);
  assert.ok(engine.topRejects().includes('bundles'));
});

test('moteur : time stop via tick et nettoyage des vieux tokens', async () => {
  const { engine, store, setNow } = makeEngine();
  await engine.handle(createEvent());
  const sc = pullbackScenario();
  for (const ev of sc.events) {
    setNow(ev.ts);
    await engine.handle(ev);
  }
  assert.equal(engine.positions.size, 1);
  // Le token reste plat : quelques trades minuscules pour ne pas être "stale"
  let ts = sc.end;
  while (engine.positions.size) {
    ts += 60_000;
    setNow(ts);
    await engine.handle(sc.stream.trade(ts, sc.stream.vSol + 0.001));
    await engine.tick();
  }
  const t = store.readLines<ClosedTrade>('trades-paper.jsonl')[0];
  assert.deepEqual(t.exitReasons, ['time_stop']);
  assert.ok(t.pnlPct < cfg.exit.timeStopMinGainPct);
  setNow(T0 + 40 * 60_000);
  await engine.tick();
  assert.equal(engine.tokens.size, 0);
});

test('paper : un aller-retour à prix constant coûte les frais + slippage simulés', async () => {
  const { TokenState } = await import('../src/market/tokenState.js');
  const s = new TokenState(createEvent(), 15);
  const ex = new PaperExecutor(cfg, () => 0.99);
  const b = (await ex.buy(s, 0.1, 15))!;
  const r = (await ex.sell(s, b.tokens, 15, true))!;
  const lossPct = (1 - r.solReceived / b.solSpent) * 100;
  // 2 × (frais courbe 1,25 % + API 0,5 % + glissement 1,5 %) + priority fees ≈ 7 %
  assert.ok(lossPct > 6 && lossPct < 9, `perte aller-retour ${lossPct.toFixed(2)}%`);
});

test('paper : achat refusé si l’impact dépasse le slippage max', async () => {
  const { TokenState } = await import('../src/market/tokenState.js');
  const s = new TokenState(createEvent(), 15);
  const ex = new PaperExecutor(cfg, () => 0.99);
  assert.equal(await ex.buy(s, 10, 12), null); // 10 SOL sur une courbe à 31 SOL
});
