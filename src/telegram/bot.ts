import type { Config } from '../configCore.js';
import type { Engine, Notifier } from '../engine.js';
import { log } from '../logger.js';
import { computeStats, statsText } from '../stats.js';
import type { Store } from '../store/journal.js';
import type { ClosedTrade } from '../types.js';

type Button = { text: string; data: string };

const HELP = `Commandes :
/status – état du bot
/positions – positions ouvertes
/stats – performances
/rejets – pourquoi le bot n'entre pas
/params – paramètres principaux
/pause – arrêter les nouvelles entrées
/reprendre – reprendre les entrées
/vendre <symbole ou mint> – vendre une position
/toutvendre – tout vendre`;

/**
 * Pilotage depuis le téléphone via un bot Telegram (API HTTP, long polling).
 * Seul TELEGRAM_CHAT_ID est autorisé à envoyer des commandes.
 */
export class TelegramBot implements Notifier {
  private api: string;
  private offset = 0;
  private queue: { text: string; buttons?: Button[] }[] = [];
  private sending = false;
  private engine?: Engine;
  private stopped = false;

  constructor(private cfg: Config, private store: Store) {
    this.api = `https://api.telegram.org/bot${cfg.telegramToken}`;
  }

  get enabled() {
    return Boolean(this.cfg.telegramToken && this.cfg.telegramChatId);
  }

  attach(engine: Engine) {
    this.engine = engine;
  }

  start() {
    if (!this.enabled) {
      log.warn('Telegram non configuré : notifications dans la console uniquement');
      return;
    }
    void this.poll();
  }

  stop() {
    this.stopped = true;
  }

  notify(text: string, buttons?: Button[]) {
    log.info(text.replace(/\n/g, ' | '));
    if (!this.enabled) return;
    this.queue.push({ text, buttons });
    void this.flush();
  }

  private async flush() {
    if (this.sending) return;
    this.sending = true;
    while (this.queue.length) {
      const m = this.queue.shift()!;
      await this.call('sendMessage', {
        chat_id: this.cfg.telegramChatId,
        text: m.text,
        disable_web_page_preview: true,
        reply_markup: m.buttons ? { inline_keyboard: [m.buttons.map((b) => ({ text: b.text, callback_data: b.data }))] } : undefined,
      });
      await new Promise((r) => setTimeout(r, 1100)); // limite Telegram ~1 msg/s par chat
    }
    this.sending = false;
  }

  private async call(method: string, body: unknown): Promise<any> {
    try {
      const res = await fetch(`${this.api}/${method}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      const j = (await res.json()) as { ok: boolean; result?: unknown; description?: string };
      if (!j.ok) log.warn(`Telegram ${method}: ${j.description}`);
      return j.result;
    } catch (e) {
      log.warn(`Telegram ${method}: ${(e as Error).message}`);
      return undefined;
    }
  }

  private async poll() {
    while (!this.stopped) {
      const updates = (await this.call('getUpdates', { offset: this.offset, timeout: 30, allowed_updates: ['message', 'callback_query'] })) as any[] | undefined;
      if (!updates) {
        await new Promise((r) => setTimeout(r, 3000));
        continue;
      }
      for (const u of updates) {
        this.offset = u.update_id + 1;
        try {
          await this.onUpdate(u);
        } catch (e) {
          log.warn(`Telegram update: ${(e as Error).message}`);
        }
      }
    }
  }

  private async onUpdate(u: any) {
    const chatId = String(u.message?.chat?.id ?? u.callback_query?.message?.chat?.id ?? '');
    if (chatId !== String(this.cfg.telegramChatId)) return; // ignore tout autre utilisateur
    if (u.callback_query) {
      await this.call('answerCallbackQuery', { callback_query_id: u.callback_query.id, text: 'Reçu' });
      const data = String(u.callback_query.data ?? '');
      if (!this.engine) return;
      if (data === 'sell:__all__') this.reply(await this.engine.sellAll());
      else if (data.startsWith('sell:')) this.reply(await this.engine.manualSell(data.slice(5)));
      return;
    }
    const text = String(u.message?.text ?? '').trim();
    const [cmdRaw, ...args] = text.split(/\s+/);
    const cmd = cmdRaw.split('@')[0].toLowerCase();
    const e = this.engine;
    if (!e) return;
    switch (cmd) {
      case '/start':
      case '/aide':
      case '/help':
        return this.reply(HELP);
      case '/status':
        return this.reply(e.statusText());
      case '/positions':
        return this.reply(e.positionsText(), [{ text: '🔴 Tout vendre', data: 'sell:__all__' }].filter(() => e.positions.size > 0));
      case '/stats': {
        const trades = this.store.readLines<ClosedTrade>(`trades-${this.cfg.mode}.jsonl`);
        return this.reply(`📊 ${this.cfg.mode.toUpperCase()}\n${statsText(computeStats(trades))}`);
      }
      case '/rejets':
        return this.reply(e.topRejects() || 'Pas encore de données');
      case '/params':
        return this.reply(paramsText(this.cfg));
      case '/pause':
        e.risk.state.manualPause = true;
        return this.reply('⏸ Nouvelles entrées en pause (les positions ouvertes restent gérées).');
      case '/reprendre':
        e.risk.state.manualPause = false;
        return this.reply('▶️ Entrées réactivées.');
      case '/vendre':
        if (!args[0]) return this.reply('Usage : /vendre <symbole ou mint>');
        return this.reply(await e.manualSell(args[0]));
      case '/toutvendre':
        return this.reply(await e.sellAll());
      default:
        return this.reply(HELP);
    }
  }

  private reply(text: string, buttons?: Button[]) {
    this.queue.push({ text, buttons: buttons?.length ? buttons : undefined });
    void this.flush();
  }
}

function paramsText(c: Config): string {
  return [
    `Mise : ${c.risk.riskPerTradePct}% du capital · max ${c.risk.maxOpenPositions} positions`,
    `Stop jour : -${c.risk.dailyStopPct}% · pause après ${c.risk.maxConsecutiveLosses} pertes`,
    `Liquidité ≥ ${c.safety.minLiquiditySol} SOL · top10 < ${c.safety.maxTop10Pct}% · dev < ${c.safety.maxDevPct}% · bundles < ${c.safety.maxBundlePct}%`,
    `Holders ≥ ${c.momentum.minHolders} · ratio ach/vend ≥ ${c.momentum.minBuyerSellerRatio}`,
    `Pullback ${c.entry.pullbackMinPct}-${c.entry.pullbackMaxPct}% · pas après +${c.entry.maxPumpPct}% · slippage ${c.entry.slippagePct}%`,
    `SL -${c.exit.stopLossPct}% · TP1 +${c.exit.tp1Pct}% (50%) · TP2 +${c.exit.tp2Pct}% (25%) · trailing ${c.exit.trailingPct}%`,
    `Time stop ${c.exit.timeStopMs / 60_000} min si < +${c.exit.timeStopMinGainPct}%`,
  ].join('\n');
}
