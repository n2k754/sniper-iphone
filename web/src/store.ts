import type { StoreLike } from '../../src/store/types.js';

const DB = 'sniper';
const OS = 'kv';

function idb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const r = indexedDB.open(DB, 1);
    r.onupgradeneeded = () => r.result.createObjectStore(OS);
    r.onsuccess = () => resolve(r.result);
    r.onerror = () => reject(r.error);
  });
}

/**
 * Stockage du téléphone (IndexedDB) : tout est chargé en mémoire à l'ouverture,
 * les écritures sont regroupées et enregistrées en arrière-plan.
 */
export class IdbStore implements StoreLike {
  private mem = new Map<string, unknown>();
  private dirty = new Set<string>();
  private timer?: number;

  private constructor(private db: IDBDatabase | null) {}

  static async open(): Promise<IdbStore> {
    let db: IDBDatabase | null = null;
    try {
      db = await idb();
    } catch {
      return new IdbStore(null); // navigation privée : rien n'est conservé
    }
    const st = new IdbStore(db);
    await new Promise<void>((resolve) => {
      const tx = db!.transaction(OS, 'readonly');
      const req = tx.objectStore(OS).openCursor();
      req.onsuccess = () => {
        const c = req.result;
        if (!c) return resolve();
        st.mem.set(String(c.key), c.value);
        c.continue();
      };
      req.onerror = () => resolve();
    });
    return st;
  }

  get persistent() {
    return this.db !== null;
  }

  readJson<T>(name: string, def: T): T {
    return this.mem.has(name) ? (structuredClone(this.mem.get(name)) as T) : def;
  }

  writeJson(name: string, data: unknown) {
    this.mem.set(name, JSON.parse(JSON.stringify(data)));
    this.mark(name);
  }

  append(name: string, obj: unknown) {
    const arr = (this.mem.get(name) as unknown[] | undefined) ?? [];
    arr.push(JSON.parse(JSON.stringify(obj)));
    if (arr.length > 5000) arr.splice(0, arr.length - 5000);
    this.mem.set(name, arr);
    this.mark(name);
  }

  readLines<T>(name: string): T[] {
    return [...((this.mem.get(name) as T[] | undefined) ?? [])];
  }

  remove(name: string) {
    this.mem.delete(name);
    this.mark(name);
  }

  private mark(name: string) {
    this.dirty.add(name);
    if (this.timer === undefined) this.timer = window.setTimeout(() => this.flush(), 1500);
  }

  flush() {
    this.timer = undefined;
    if (!this.db || !this.dirty.size) return;
    const tx = this.db.transaction(OS, 'readwrite');
    const os = tx.objectStore(OS);
    for (const k of this.dirty) {
      if (this.mem.has(k)) os.put(this.mem.get(k), k);
      else os.delete(k);
    }
    this.dirty.clear();
  }
}
