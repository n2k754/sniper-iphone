import fs from 'node:fs';
import path from 'node:path';

import type { StoreLike } from './types.js';

/** Petit stockage sur disque : fichiers JSON et JSONL dans DATA_DIR */
export class Store implements StoreLike {
  constructor(readonly dir: string) {
    fs.mkdirSync(dir, { recursive: true });
  }

  file(name: string) {
    return path.join(this.dir, name);
  }

  readJson<T>(name: string, def: T): T {
    try {
      return JSON.parse(fs.readFileSync(this.file(name), 'utf8')) as T;
    } catch {
      return def;
    }
  }

  writeJson(name: string, data: unknown) {
    const f = this.file(name);
    const tmp = `${f}.tmp`;
    fs.writeFileSync(tmp, JSON.stringify(data, null, 2));
    fs.renameSync(tmp, f);
  }

  append(name: string, obj: unknown) {
    fs.appendFileSync(this.file(name), JSON.stringify(obj) + '\n');
  }

  readLines<T>(name: string): T[] {
    try {
      return fs
        .readFileSync(this.file(name), 'utf8')
        .split('\n')
        .filter(Boolean)
        .map((l) => JSON.parse(l) as T);
    } catch {
      return [];
    }
  }
}
