import { config } from './config.js';
import { Engine } from './engine.js';
import type { Executor } from './exec/executor.js';
import { LiveExecutor } from './exec/live.js';
import { PaperExecutor } from './exec/paper.js';
import { PumpPortalFeed } from './feed/pumpportal.js';
import { log } from './logger.js';
import { RiskManager } from './risk/riskManager.js';
import { OnChainSafetyChecker } from './safety/checks.js';
import { DevHistory } from './safety/devHistory.js';
import { computeStats, liveGateVerdict } from './stats.js';
import { Store } from './store/journal.js';
import { TelegramBot } from './telegram/bot.js';
import type { ClosedTrade } from './types.js';

async function main() {
  const store = new Store(config.dataDir);
  const tg = new TelegramBot(config, store);

  // ---- Garde-fou : pas de live sans paper trading concluant ----
  let exec: Executor;
  if (config.mode === 'live') {
    const paper = computeStats(store.readLines<ClosedTrade>('trades-paper.jsonl'));
    const v = liveGateVerdict(paper, config.liveGate.minPaperTrades);
    if (config.liveGate.enabled && !v.ok) {
      log.error(`Mode live refusé : ${v.why}. Continue en paper (ou LIVE_GATE=false à tes risques).`);
      process.exit(1);
    }
    exec = new LiveExecutor(config);
    const bal = await exec.balanceSol();
    log.warn(`MODE LIVE · wallet ${exec.wallet} · solde ${bal?.toFixed(4)} SOL`);
  } else {
    exec = new PaperExecutor(config);
    log.info('Mode PAPER : aucune transaction réelle');
  }

  // Les frais fixes (priority fee, tip) pèsent lourd sur de petites mises
  const size = (config.risk.capitalSol * config.risk.riskPerTradePct) / 100;
  const fixedRoundTrip = 2 * (config.entry.priorityFeeSol + config.entry.jitoTipSol);
  const fixedPct = (fixedRoundTrip / size) * 100;
  if (fixedPct > 2) {
    log.warn(
      `Mise de ${size.toFixed(4)} SOL : les frais fixes (${fixedRoundTrip} SOL aller-retour) coûtent ${fixedPct.toFixed(1)}% par trade, ` +
        `en plus des ~5 % de frais et slippage. Augmente le capital ou baisse PRIORITY_FEE_SOL / JITO_TIP_SOL.`,
    );
  }

  const devs = new DevHistory(store);
  const saved = store.readJson<any>(`state-${exec.kind}.json`, undefined);
  const risk = new RiskManager(config, saved?.risk);
  const feed = new PumpPortalFeed(config.pumpPortalWs, config.pumpPortalApiKey);
  const engine = new Engine(config, exec, new OnChainSafetyChecker(config, devs), risk, store, devs, tg, {
    subscribe: (m) => feed.subscribeTrades(m),
    unsubscribe: (m) => feed.unsubscribeTrades(m),
    record: config.recordFeed,
    persist: true,
  });
  engine.restore(saved);
  tg.attach(engine);

  feed.on('event', (ev) => {
    engine.handle(ev).catch((e) => log.error(`handle: ${(e as Error).message}`));
  });
  let wasConnected = false;
  feed.on('disconnected', () => {
    if (wasConnected) tg.notify('⚠️ Flux PumpPortal coupé, reconnexion en cours…');
    wasConnected = false;
  });
  feed.on('connected', () => (wasConnected = true));
  feed.start();
  tg.start();

  let ticking = false;
  const tick = setInterval(async () => {
    if (ticking) return;
    ticking = true;
    try {
      await engine.tick();
    } catch (e) {
      log.error(`tick: ${(e as Error).message}`);
    } finally {
      ticking = false;
    }
  }, 2000);

  // En live, recaler le capital sur le solde réel quand aucune position n'est ouverte
  const sync = setInterval(async () => {
    devs.flush();
    if (exec.kind === 'live' && engine.positions.size === 0) {
      const b = await exec.balanceSol().catch(() => null);
      if (b != null) risk.syncEquity(b);
    }
  }, 60_000);

  tg.notify(`🤖 Sniper démarré en mode ${exec.kind.toUpperCase()}\n${engine.statusText()}`);

  const shutdown = () => {
    log.info('Arrêt…');
    clearInterval(tick);
    clearInterval(sync);
    feed.stop();
    tg.stop();
    devs.flush();
    setTimeout(() => process.exit(0), 1500);
  };
  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}

main().catch((e) => {
  log.error(e instanceof Error ? e.stack ?? e.message : String(e));
  process.exit(1);
});
