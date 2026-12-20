import type { StoreLike as Store } from '../store/types.js';

interface Launch {
  mint: string;
  ts: number;
  peakPrice: number;
  lastPrice: number;
  devSoldAll: boolean;
  rug?: boolean;
}

interface DevRecord {
  launches: Launch[];
}

/**
 * Historique des devs construit à partir de tout ce que le bot observe.
 * Un lancement est compté comme "rug" si, dans l'heure, le prix chute de plus de 80 %
 * depuis son plus haut ET que le dev a tout vendu, ou si le prix chute de plus de 95 %.
 * Plus le bot tourne longtemps, plus cet historique est utile.
 */
export class DevHistory {
  private devs: Record<string, DevRecord>;
  private dirty = false;

  /** @param retentionDays durée de conservation de l'historique (moins sur téléphone) */
  constructor(private store: Store, private retentionDays = 30) {
    this.devs = store.readJson<Record<string, DevRecord>>('devs.json', {});
  }

  onLaunch(dev: string, mint: string, ts: number, price: number) {
    const rec = (this.devs[dev] ??= { launches: [] });
    rec.launches.push({ mint, ts, peakPrice: price, lastPrice: price, devSoldAll: false });
    if (rec.launches.length > 50) rec.launches.shift();
    this.dirty = true;
  }

  onPrice(dev: string, mint: string, price: number, devBalance: number) {
    const l = this.devs[dev]?.launches.find((x) => x.mint === mint);
    if (!l) return;
    l.lastPrice = price;
    if (price > l.peakPrice) l.peakPrice = price;
    if (devBalance <= 0) l.devSoldAll = true;
    const dd = 1 - price / l.peakPrice;
    if (!l.rug && ((dd > 0.8 && l.devSoldAll) || dd > 0.95)) {
      l.rug = true;
      this.dirty = true;
    }
  }

  stats(dev: string, now: number): { rugs: number; launches24h: number; launches: number } {
    const ls = this.devs[dev]?.launches ?? [];
    return {
      rugs: ls.filter((l) => l.rug).length,
      launches24h: ls.filter((l) => now - l.ts < 86_400_000).length,
      launches: ls.length,
    };
  }

  flush() {
    if (!this.dirty) return;
    // On ne garde que 30 jours
    const cutoff = Date.now() - this.retentionDays * 86_400_000;
    for (const [k, v] of Object.entries(this.devs)) {
      v.launches = v.launches.filter((l) => l.ts > cutoff);
      if (!v.launches.length) delete this.devs[k];
    }
    this.store.writeJson('devs.json', this.devs);
    this.dirty = false;
  }
}
