type Level = 'debug' | 'info' | 'warn' | 'error';
const order: Record<Level, number> = { debug: 10, info: 20, warn: 30, error: 40 };
const envLevel = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env?.LOG_LEVEL as Level | undefined;
let min = order[envLevel ?? 'info'] ?? 20;

type Sink = (level: Level, msg: string) => void;
const sinks: Sink[] = [];

/** Permet à l'interface web d'afficher les logs */
export function addLogSink(s: Sink) {
  sinks.push(s);
}
export function setLogLevel(l: Level) {
  min = order[l];
}

function out(level: Level, msg: string, extra?: unknown) {
  if (order[level] < min) return;
  const line = `${new Date().toISOString()} ${level.toUpperCase().padEnd(5)} ${msg}`;
  if (extra !== undefined) console.log(line, extra);
  else console.log(line);
  for (const s of sinks) s(level, msg);
}

export const log = {
  debug: (m: string, e?: unknown) => out('debug', m, e),
  info: (m: string, e?: unknown) => out('info', m, e),
  warn: (m: string, e?: unknown) => out('warn', m, e),
  error: (m: string, e?: unknown) => out('error', m, e),
};
