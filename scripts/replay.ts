/**
 * Rejoue un flux enregistré (data/feed-*.jsonl) avec les paramètres actuels de config/.env.
 * Permet de tester des réglages sans risquer un SOL.
 *   npm run replay -- data/feed-2026-12-20.jsonl [autres fichiers...]
 * Variables utiles : REPLAY_SEED=42, et toutes les variables de stratégie (MIN_HOLDERS=80 npm run replay ...)
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import readline from 'node:readline';
import { config } from '../src/config.js';
import { Engine } from '../src/engine.js';
import { PaperExecutor } from '../src/exec/paper.js';
import { RiskManager } from '../src/risk/riskManager.js';
import { DevHistory } from '../src/safety/devHistory.js';
import { RecordedSafetyChecker } from '../src/safety/recorded.js';
import { computeStats, statsText } from '../src/stats.js';
import { Store } from '../src/store/journal.js';
import type { ClosedTrade, FeedEvent } from '../src/types.js';
import { seededRandom } from '../src/util/rng.js';

async function main() {
  const files = process.argv.slice(2);
  if (!files.length) {
    console.error('Usage: npm run replay -- data/feed-AAAA-MM-JJ.jsonl [...]');
    process.exit(1);
  }
  const checker = new RecordedSafetyChecker();
  const events: FeedEvent[] = [];
  for (const f of files) {
    const rl = readline.createInterface({ input: fs.createReadStream(f) });
    for await (const line of rl) {
      if (!line) continue;
      const o = JSON.parse(line);
      if (o.kind === 'safety') {
        const { kind: _k, ...r } = o;
        checker.add(r);
      } else events.push(o);
    }
  }
  events.sort((a, b) => a.ts - b.ts);
  console.log(`${events.length} événements chargés`);

  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'replay-'));
  const store = new Store(tmp);
  const devs = new DevHistory(store);
  let now = events[0]?.ts ?? Date.now();
  const cfg = { ...config, mode: 'paper' as const };
  const risk = new RiskManager(cfg);
  const engine = new Engine(cfg, new PaperExecutor(cfg, seededRandom(Number(process.env.REPLAY_SEED ?? 42))), checker, risk, store, devs, { notify: () => {} }, {
    now: () => now,
    syncSafety: true,
  });

  let nextTick = now + 2000;
  for (const ev of events) {
    while (nextTick <= ev.ts) {
      now = nextTick;
      await engine.tick();
      nextTick += 2000;
    }
    now = ev.ts;
    await engine.handle(ev);
  }
  // Clôture des positions restantes au dernier prix
  for (let i = 0; i < 10 && engine.positions.size; i++) await engine.sellAll();

  const trades = store.readLines<ClosedTrade>('trades-paper.jsonl');
  console.log('\n=== Résultat du replay ===');
  console.log(statsText(computeStats(trades)));
  console.log(`Capital final : ${risk.state.equitySol.toFixed(4)} SOL (départ ${cfg.risk.capitalSol})`);
  console.log('\nPrincipales raisons de non-entrée :');
  console.log(engine.topRejects(10));
  fs.rmSync(tmp, { recursive: true, force: true });
}

main();
