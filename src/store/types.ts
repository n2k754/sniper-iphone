/** Stockage clé/valeur minimal, implémenté sur disque (serveur) ou IndexedDB (navigateur) */
export interface StoreLike {
  readJson<T>(name: string, def: T): T;
  writeJson(name: string, data: unknown): void;
  append(name: string, obj: unknown): void;
  readLines<T>(name: string): T[];
}
