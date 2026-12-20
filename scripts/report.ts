/** Rapport de performance : npm run report [paper|live] */
import { config } from '../src/config.js';
import { computeStats, liveGateVerdict, statsText } from '../src/stats.js';
import { Store } from '../src/store/journal.js';
import type { ClosedTrade } from '../src/types.js';

const mode = process.argv[2] ?? 'paper';
const store = new Store(config.dataDir);
const trades = store.readLines<ClosedTrade>(`trades-${mode}.jsonl`);
const s = computeStats(trades);
console.log(`=== ${mode.toUpperCase()} ===`);
console.log(statsText(s));
if (mode === 'paper') {
  const v = liveGateVerdict(s, config.liveGate.minPaperTrades);
  console.log(`\nPassage en live : ${v.ok ? '✅ autorisé' : '⛔ refusé'} (${v.why})`);
}
