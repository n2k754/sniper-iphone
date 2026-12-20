import nacl from 'tweetnacl';
import type { Config } from '../../src/configCore.js';
import type { BuyResult, Executor, SellResult } from '../../src/exec/executor.js';
import { log } from '../../src/logger.js';
import type { TokenState } from '../../src/market/tokenState.js';
import { Rpc } from '../../src/safety/rpc.js';
import { b58decode, b58encode } from '../../src/util/base58.js';

/**
 * Exécution réelle depuis le téléphone :
 * PumpPortal (API trade-local) construit la transaction, elle est signée ICI avec la clé
 * du wallet dédié (stockée uniquement sur ce téléphone), puis envoyée au RPC.
 */
export class BrowserLiveExecutor implements Executor {
  readonly kind = 'live' as const;
  readonly wallet: string;
  private secret: Uint8Array;
  private rpc: Rpc;
  private send: Rpc;

  constructor(private cfg: Config) {
    const kp = keypairFromBase58(cfg.walletPrivateKey);
    this.secret = kp.secretKey;
    this.wallet = kp.publicKey;
    this.rpc = new Rpc(cfg.rpcUrl, 4);
    this.send = new Rpc(cfg.sendUrl, 4);
  }

  async balanceSol() {
    const r = await this.rpc.call<{ value: number }>('getBalance', [this.wallet]);
    return r.value / 1e9;
  }

  async buy(s: TokenState, sol: number, slippagePct: number): Promise<BuyResult | null> {
    const sig = await this.trade({ action: 'buy', mint: s.mint, amount: sol, denominatedInSol: 'true', slippage: slippagePct });
    if (!sig) return null;
    const d = await this.deltas(sig, s.mint);
    if (!d || d.tokenDelta <= 0) return null;
    return { tokens: d.tokenDelta, solSpent: -d.solDelta, signature: sig };
  }

  async sell(s: TokenState, tokens: number, slippagePct: number, sellAll: boolean): Promise<SellResult | null> {
    const amount = sellAll ? '100%' : Math.floor(tokens * 1e6) / 1e6;
    const sig = await this.trade({ action: 'sell', mint: s.mint, amount, denominatedInSol: 'false', slippage: slippagePct });
    if (!sig) return null;
    const d = await this.deltas(sig, s.mint);
    if (!d || d.tokenDelta >= 0) return null;
    return { tokensSold: -d.tokenDelta, solReceived: d.solDelta, signature: sig };
  }

  private async trade(p: { action: 'buy' | 'sell'; mint: string; amount: number | string; denominatedInSol: string; slippage: number }) {
    try {
      const res = await fetch(this.cfg.pumpPortalTradeUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ publicKey: this.wallet, ...p, priorityFee: this.cfg.entry.priorityFeeSol, pool: 'auto' }),
      });
      if (!res.ok) {
        log.warn(`PumpPortal ${p.action}: HTTP ${res.status} ${await res.text().catch(() => '')}`);
        return null;
      }
      const tx = new Uint8Array(await res.arrayBuffer());
      const sig = signTransaction(tx, this.secret);
      await this.send.call('sendTransaction', [base64(tx), { encoding: 'base64', skipPreflight: true, maxRetries: 3 }]);
      return (await this.waitConfirmed(sig)) ? sig : null;
    } catch (e) {
      log.warn(`${p.action} ${p.mint} échoué: ${(e as Error).message}`);
      return null;
    }
  }

  private async waitConfirmed(sig: string, timeoutMs = 40_000) {
    const end = Date.now() + timeoutMs;
    while (Date.now() < end) {
      const r = await this.rpc.call<{ value: any[] }>('getSignatureStatuses', [[sig]]);
      const st = r.value[0];
      if (st?.err) {
        log.warn(`transaction en erreur: ${JSON.stringify(st.err)}`);
        return false;
      }
      if (st && (st.confirmationStatus === 'confirmed' || st.confirmationStatus === 'finalized')) return true;
      await new Promise((r) => setTimeout(r, 800));
    }
    log.warn('transaction non confirmée après 40 s');
    return false;
  }

  private async deltas(sig: string, mint: string) {
    for (let i = 0; i < 10; i++) {
      const tx = await this.rpc.call<any>('getTransaction', [sig, { encoding: 'json', maxSupportedTransactionVersion: 0, commitment: 'confirmed' }]);
      if (tx?.meta) {
        const solDelta = (tx.meta.postBalances[0] - tx.meta.preBalances[0]) / 1e9;
        const find = (arr: any[] | undefined) => arr?.find((b) => b.mint === mint && b.owner === this.wallet)?.uiTokenAmount?.uiAmount ?? 0;
        return { solDelta, tokenDelta: find(tx.meta.postTokenBalances) - find(tx.meta.preTokenBalances) };
      }
      await new Promise((r) => setTimeout(r, 1000));
    }
    return null;
  }
}

export function keypairFromBase58(key: string): { secretKey: Uint8Array; publicKey: string } {
  const raw = key.trim().startsWith('[') ? Uint8Array.from(JSON.parse(key)) : b58decode(key);
  if (raw.length !== 64) throw new Error('clé privée invalide (64 octets attendus)');
  const kp = nacl.sign.keyPair.fromSecretKey(raw);
  return { secretKey: kp.secretKey, publicKey: b58encode(kp.publicKey) };
}

/**
 * Signe une transaction sérialisée (legacy ou v0) : [nb signatures][signatures 64 o][message].
 * Notre wallet est le payeur, donc la signature n°0. Renvoie la signature en base58.
 */
export function signTransaction(tx: Uint8Array, secret: Uint8Array): string {
  let n = 0;
  let shift = 0;
  let off = 0;
  for (;;) {
    const b = tx[off++];
    n |= (b & 0x7f) << shift;
    if (!(b & 0x80)) break;
    shift += 7;
  }
  if (n < 1) throw new Error('transaction sans emplacement de signature');
  const message = tx.subarray(off + 64 * n);
  const sig = nacl.sign.detached(message, secret);
  tx.set(sig, off);
  return b58encode(sig);
}

function base64(bytes: Uint8Array) {
  let s = '';
  for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(s);
}
