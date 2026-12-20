import { EventEmitter } from 'node:events';
import WebSocket from 'ws';
import { log } from '../logger.js';
import { parseMessage } from './parse.js';

export { parseMessage };

/**
 * Client du flux temps réel PumpPortal (une seule connexion WebSocket, comme le demande PumpPortal).
 * Émet des événements 'event' typés (création, trade, migration).
 */
export class PumpPortalFeed extends EventEmitter {
  private ws?: WebSocket;
  private subscribed = new Set<string>();
  private retry = 0;
  private closed = false;
  private pingTimer?: NodeJS.Timeout;
  lastMessageAt = 0;

  constructor(private url: string, private apiKey = '') {
    super();
  }

  start() {
    this.closed = false;
    this.connect();
  }

  stop() {
    this.closed = true;
    clearInterval(this.pingTimer);
    this.ws?.close();
  }

  private connect() {
    const url = this.apiKey ? `${this.url}?api-key=${encodeURIComponent(this.apiKey)}` : this.url;
    const ws = new WebSocket(url);
    this.ws = ws;
    ws.on('open', () => {
      this.retry = 0;
      log.info('PumpPortal connecté');
      this.send({ method: 'subscribeNewToken' });
      this.send({ method: 'subscribeMigration' });
      if (this.subscribed.size) this.send({ method: 'subscribeTokenTrade', keys: [...this.subscribed] });
      clearInterval(this.pingTimer);
      this.pingTimer = setInterval(() => {
        if (ws.readyState === WebSocket.OPEN) ws.ping();
        // Aucune donnée depuis 60 s : on force une reconnexion
        if (Date.now() - this.lastMessageAt > 60_000 && this.lastMessageAt > 0) ws.terminate();
      }, 15_000);
      this.emit('connected');
    });
    ws.on('message', (buf) => {
      this.lastMessageAt = Date.now();
      let m: any;
      try {
        m = JSON.parse(buf.toString());
      } catch {
        return;
      }
      const ev = parseMessage(m, Date.now());
      if (ev) this.emit('event', ev);
    });
    ws.on('close', () => {
      clearInterval(this.pingTimer);
      this.emit('disconnected');
      if (this.closed) return;
      const delay = Math.min(30_000, 1000 * 2 ** this.retry++);
      log.warn(`PumpPortal déconnecté, reconnexion dans ${delay / 1000}s`);
      setTimeout(() => this.connect(), delay);
    });
    ws.on('error', (e) => log.warn(`PumpPortal erreur: ${e.message}`));
  }

  private send(obj: unknown) {
    if (this.ws?.readyState === WebSocket.OPEN) this.ws.send(JSON.stringify(obj));
  }

  subscribeTrades(mints: string[]) {
    const fresh = mints.filter((m) => !this.subscribed.has(m));
    if (!fresh.length) return;
    fresh.forEach((m) => this.subscribed.add(m));
    this.send({ method: 'subscribeTokenTrade', keys: fresh });
  }

  unsubscribeTrades(mints: string[]) {
    const old = mints.filter((m) => this.subscribed.delete(m));
    if (old.length) this.send({ method: 'unsubscribeTokenTrade', keys: old });
  }
}

