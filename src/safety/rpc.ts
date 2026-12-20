/** Client JSON-RPC Solana minimal (fetch), utilisable dans Node comme dans Safari */
export class Rpc {
  private id = 0;
  private active = 0;
  private queue: (() => void)[] = [];

  constructor(private url: string, private maxConcurrent = 4) {}

  async call<T = any>(method: string, params: unknown[]): Promise<T> {
    if (this.active >= this.maxConcurrent) await new Promise<void>((r) => this.queue.push(r));
    this.active++;
    try {
      for (let attempt = 0; ; attempt++) {
        const res = await fetch(this.url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ jsonrpc: '2.0', id: ++this.id, method, params }),
        });
        if (res.status === 429 && attempt < 3) {
          await new Promise((r) => setTimeout(r, 500 * 2 ** attempt));
          continue;
        }
        if (!res.ok) throw new Error(`RPC ${method}: HTTP ${res.status}`);
        const j = (await res.json()) as { result?: T; error?: { message: string } };
        if (j.error) throw new Error(`RPC ${method}: ${j.error.message}`);
        return j.result as T;
      }
    } finally {
      this.active--;
      this.queue.shift()?.();
    }
  }
}
