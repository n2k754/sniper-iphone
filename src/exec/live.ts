import {
  Connection,
  Keypair,
  PublicKey,
  SystemProgram,
  TransactionMessage,
  VersionedTransaction,
  type AddressLookupTableAccount,
} from '@solana/web3.js';
import bs58 from 'bs58';
import type { Config } from '../configCore.js';
import { log } from '../logger.js';
import type { TokenState } from '../market/tokenState.js';
import type { BuyResult, Executor, SellResult } from './executor.js';

const JITO_TIP_ACCOUNTS = [
  '96gYZGLnJYVFmbjzopPSU6QiEV5fGqZNyN9nmNhvrZU5',
  'HFqU5x63VTqvQss8hp11i4wVV8bD44PvwucfZ2bU7gRe',
  'Cw8CFyM9FkoMi7K7Crf6HNQqf4uEMzpKw6QNghXLvLkY',
  'ADaUMid9yfUytqMBgopwjb2DTLSokTSzL1zt6iGPaS49',
  'DfXygSm4jCyNCybVYYK6DwvWqjKee8pbDmJGcLWNDXjh',
  'ADuUkR4vqLUMWXxW9gh6D6L8pMSawimctcNZ5pGwDcEt',
  'DttWaMuVvTiduZRnguLF7jNxTgiMBZ1hyAumKUiL2KRL',
  '3AVi9Tg9Uo68tJfuvoKvqKNWKkC5wPdSSdeBnizKZ6jT',
];
const JITO_URL = process.env.JITO_URL || 'https://mainnet.block-engine.jito.wtf/api/v1/transactions';

/**
 * Exécution réelle via l'API "trade-local" de PumpPortal :
 * PumpPortal construit la transaction (pump.fun, PumpSwap ou Raydium selon le pool),
 * elle est signée ICI avec la clé locale (la clé ne quitte jamais la machine) puis envoyée au RPC.
 */
export class LiveExecutor implements Executor {
  readonly kind = 'live' as const;
  readonly wallet: string;
  private kp: Keypair;
  private conn: Connection;
  private sendConn: Connection;

  constructor(private cfg: Config) {
    if (!cfg.walletPrivateKey) throw new Error('WALLET_PRIVATE_KEY manquante pour le mode live');
    this.kp = Keypair.fromSecretKey(bs58.decode(cfg.walletPrivateKey));
    this.wallet = this.kp.publicKey.toBase58();
    this.conn = new Connection(cfg.rpcUrl, 'confirmed');
    this.sendConn = new Connection(cfg.sendUrl, 'confirmed');
  }

  async balanceSol() {
    return (await this.conn.getBalance(this.kp.publicKey)) / 1e9;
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

  private async trade(p: { action: 'buy' | 'sell'; mint: string; amount: number | string; denominatedInSol: string; slippage: number }): Promise<string | null> {
    try {
      const res = await fetch(this.cfg.pumpPortalTradeUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          publicKey: this.wallet,
          ...p,
          priorityFee: this.cfg.entry.priorityFeeSol,
          pool: 'auto',
        }),
      });
      if (!res.ok) {
        log.warn(`PumpPortal ${p.action} ${p.mint}: HTTP ${res.status} ${await res.text().catch(() => '')}`);
        return null;
      }
      let tx = VersionedTransaction.deserialize(new Uint8Array(await res.arrayBuffer()));
      if (this.cfg.entry.jitoTipSol > 0) tx = await this.withJitoTip(tx);
      tx.sign([this.kp]);
      const raw = tx.serialize();
      const sig = bs58.encode(tx.signatures[0]);
      await Promise.allSettled([
        this.sendConn.sendRawTransaction(raw, { skipPreflight: true, maxRetries: 3 }),
        this.cfg.entry.jitoTipSol > 0 ? this.sendJito(raw) : Promise.resolve(),
      ]);
      return (await this.waitConfirmed(sig)) ? sig : null;
    } catch (e) {
      log.warn(`trade ${p.action} ${p.mint} échoué: ${(e as Error).message}`);
      return null;
    }
  }

  private async waitConfirmed(sig: string, timeoutMs = 40_000): Promise<boolean> {
    const end = Date.now() + timeoutMs;
    while (Date.now() < end) {
      const st = (await this.conn.getSignatureStatuses([sig])).value[0];
      if (st?.err) {
        log.warn(`tx ${sig} en erreur: ${JSON.stringify(st.err)}`);
        return false;
      }
      if (st && (st.confirmationStatus === 'confirmed' || st.confirmationStatus === 'finalized')) return true;
      await new Promise((r) => setTimeout(r, 800));
    }
    log.warn(`tx ${sig} non confirmée après ${timeoutMs / 1000}s`);
    return false;
  }

  /** Variation réelle du solde SOL et du solde de tokens pour notre wallet */
  private async deltas(sig: string, mint: string): Promise<{ solDelta: number; tokenDelta: number } | null> {
    for (let i = 0; i < 10; i++) {
      const tx = await this.conn.getTransaction(sig, { maxSupportedTransactionVersion: 0, commitment: 'confirmed' });
      if (tx?.meta) {
        const solDelta = (tx.meta.postBalances[0] - tx.meta.preBalances[0]) / 1e9;
        const find = (arr: typeof tx.meta.preTokenBalances) =>
          arr?.find((b) => b.mint === mint && b.owner === this.wallet)?.uiTokenAmount.uiAmount ?? 0;
        const tokenDelta = find(tx.meta.postTokenBalances) - find(tx.meta.preTokenBalances);
        return { solDelta, tokenDelta };
      }
      await new Promise((r) => setTimeout(r, 1000));
    }
    return null;
  }

  private async withJitoTip(tx: VersionedTransaction): Promise<VersionedTransaction> {
    const alts: AddressLookupTableAccount[] = [];
    for (const l of tx.message.addressTableLookups) {
      const a = (await this.conn.getAddressLookupTable(l.accountKey)).value;
      if (a) alts.push(a);
    }
    const msg = TransactionMessage.decompile(tx.message, { addressLookupTableAccounts: alts });
    const tipTo = new PublicKey(JITO_TIP_ACCOUNTS[Math.floor(Math.random() * JITO_TIP_ACCOUNTS.length)]);
    msg.instructions.push(
      SystemProgram.transfer({ fromPubkey: this.kp.publicKey, toPubkey: tipTo, lamports: Math.round(this.cfg.entry.jitoTipSol * 1e9) }),
    );
    return new VersionedTransaction(msg.compileToV0Message(alts));
  }

  private async sendJito(raw: Uint8Array) {
    const res = await fetch(JITO_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'sendTransaction', params: [Buffer.from(raw).toString('base64'), { encoding: 'base64' }] }),
    });
    if (!res.ok) log.debug(`Jito: HTTP ${res.status}`);
  }
}
