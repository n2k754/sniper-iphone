import { parseMessage } from '../../src/feed/parse.js';
import { log } from '../../src/logger.js';
import type { FeedEvent } from '../../src/types.js';

/** Flux PumpPortal dans le navigateur (WebSocket natif), avec reconnexion automatique */
export class BrowserFeed {
  private ws?: WebSocket;
  private subscribed = new Set<string>();
  private retry = 0;
  private running = false;
  private watchdog?: number;
  lastMessageAt = 0;
  onEvent: (ev: FeedEvent) => void = () => {};
  onStatus: (connected: boolean) => void = () => {};

  constructor(private url: string, private apiKey = '') {}

  get connected() {
    return this.ws?.readyState === WebSocket.OPEN;
  }

  start() {
    if (this.running) return;
    this.running = true;
    this.connect();
    this.watchdog = window.setInterval(() => {
      // Aucune donnée depuis 60 s (veille, réseau mobile) : on reconnecte
      if (this.running && this.lastMessageAt && Date.now() - this.lastMessageAt > 60_000) this.ws?.close();
    }, 15_000);
  }

  stop() {
    this.running = false;
    clearInterval(this.watchdog);
    this.ws?.close();
  }

  /** Reconnexion immédiate (au retour de veille) */
  kick() {
    if (this.running && !this.connected) {
      this.ws?.close();
      this.retry = 0;
      this.connect();
    }
  }

  private connect() {
    const url = this.apiKey ? `${this.url}?api-key=${encodeURIComponent(this.apiKey)}` : this.url;
    let ws: WebSocket;
    try {
      ws = new WebSocket(url);
    } catch (e) {
      log.warn(`PumpPortal: ${(e as Error).message}`);
      return;
    }
    this.ws = ws;
    ws.onopen = () => {
      this.retry = 0;
      this.lastMessageAt = Date.now();
      this.send({ method: 'subscribeNewToken' });
      this.send({ method: 'subscribeMigration' });
      if (this.subscribed.size) this.send({ method: 'subscribeTokenTrade', keys: [...this.subscribed] });
      this.onStatus(true);
    };
    ws.onmessage = (m) => {
      this.lastMessageAt = Date.now();
      let o: unknown;
      try {
        o = JSON.parse(String(m.data));
      } catch {
        return;
      }
      const ev = parseMessage(o, Date.now());
      if (ev) this.onEvent(ev);
    };
    ws.onclose = () => {
      if (this.ws !== ws) return;
      this.onStatus(false);
      if (!this.running) return;
      const delay = Math.min(30_000, 1000 * 2 ** this.retry++);
      window.setTimeout(() => this.running && this.ws === ws && this.connect(), delay);
    };
  }

  private send(o: unknown) {
    if (this.connected) this.ws!.send(JSON.stringify(o));
  }

  subscribeTrades(mints: string[]) {
    const fresh = mints.filter((m) => !this.subscribed.has(m));
    fresh.forEach((m) => this.subscribed.add(m));
    if (fresh.length) this.send({ method: 'subscribeTokenTrade', keys: fresh });
  }

  unsubscribeTrades(mints: string[]) {
    const old = mints.filter((m) => this.subscribed.delete(m));
    if (old.length) this.send({ method: 'unsubscribeTokenTrade', keys: old });
  }
}
