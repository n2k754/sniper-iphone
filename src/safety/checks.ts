import type { Config } from '../configCore.js';
import { log } from '../logger.js';
import type { TokenState } from '../market/tokenState.js';
import type { SafetyResult } from '../types.js';
import type { DevHistory } from './devHistory.js';
import { Rpc } from './rpc.js';

const TOKEN_2022 = 'TokenzQdBNbLqP5VEhdkAS6EPFLC1tMEpFAjaPqxgcRF';
const SYSTEM_PROGRAM = '11111111111111111111111111111111';

export interface SafetyChecker {
  check(s: TokenState, now: number): Promise<SafetyResult>;
}

interface StaticInfo {
  mintRevoked: boolean;
  freezeRevoked: boolean;
  tokenProgram: string;
  taxPct: number;
  dangerous: string[];
  supply: number;
  createSlot?: number;
}

/**
 * Contrôles anti-rug on-chain (JSON-RPC brut : fonctionne sur serveur et dans Safari).
 * - autorités mint / freeze révoquées, extensions Token-2022 dangereuses, taxe de transfert
 * - liquidité minimum et verrouillée (courbe pump.fun / pool PumpSwap dont les LP sont brûlés)
 * - concentration top 10 (hors comptes de programme = pool, courbe), part du dev
 * - bundles : wallets ayant acheté dans le slot du lancement + wallets financés par une même source
 * - test de vente empirique : plusieurs wallets ont déjà vendu avec succès
 * - historique du dev
 */
export class OnChainSafetyChecker implements SafetyChecker {
  private rpc: Rpc;
  private staticCache = new Map<string, StaticInfo>();
  private funderCache = new Map<string, string | null>();
  private ownerKind = new Map<string, 'wallet' | 'program'>();

  constructor(private cfg: Config, private devs: DevHistory) {
    this.rpc = new Rpc(cfg.rpcUrl, 4);
  }

  async check(s: TokenState, now: number): Promise<SafetyResult> {
    const c = this.cfg.safety;
    const reasons: string[] = [];
    const d: SafetyResult['details'] = {};
    try {
      const st = await this.staticInfo(s);
      d.mintRevoked = st.mintRevoked;
      d.freezeRevoked = st.freezeRevoked;
      d.tokenProgram = st.tokenProgram;
      d.taxPct = st.taxPct;
      d.dangerousExtensions = st.dangerous;
      if (c.requireMintRevoked && !st.mintRevoked) reasons.push('mint authority active');
      if (c.requireFreezeRevoked && !st.freezeRevoked) reasons.push('freeze authority active');
      if (st.taxPct > c.maxTaxPct) reasons.push(`taxe ${st.taxPct}%`);
      if (st.dangerous.length) reasons.push(`extensions dangereuses: ${st.dangerous.join(',')}`);

      // Liquidité
      d.liquiditySol = s.liquiditySol;
      d.liquidityLocked = s.pool === 'pump' || s.pool === 'pump-amm';
      if (s.liquiditySol < c.minLiquiditySol) reasons.push(`liquidité ${s.liquiditySol.toFixed(1)} SOL`);
      if (!d.liquidityLocked) reasons.push(`liquidité non vérifiée sur le pool ${s.pool}`);

      // Holders
      const holders = await this.largestHolders(s.mint);
      const supply = st.supply;
      const top10 = holders.slice(0, 10);
      d.top10Pct = (top10.reduce((a, h) => a + h.amount, 0) / supply) * 100;
      const devOnChain = holders.find((h) => h.owner === s.creator)?.amount;
      d.devPct = ((devOnChain ?? s.balances.get(s.creator) ?? 0) / supply) * 100;
      d.whales = holders.filter((h) => (h.amount / supply) * 100 >= this.cfg.exit.whalePct).map((h) => h.owner);
      if (d.top10Pct > c.maxTop10Pct) reasons.push(`top 10 = ${d.top10Pct.toFixed(1)}%`);
      if (d.devPct > c.maxDevPct) reasons.push(`dev = ${d.devPct.toFixed(1)}%`);

      // Bundles
      const bundleWallets = await this.bundleWallets(s, st, top10.map((h) => h.owner));
      const amountOf = (w: string) => holders.find((h) => h.owner === w)?.amount ?? s.balances.get(w) ?? 0;
      d.bundlePct = ([...bundleWallets].reduce((a, w) => a + amountOf(w), 0) / supply) * 100;
      if (d.bundlePct > c.maxBundlePct) reasons.push(`bundles = ${d.bundlePct.toFixed(1)}%`);

      // Test de vente empirique (pas de honeypot)
      d.distinctSellers = s.sellers.size;
      if (s.sellers.size < c.minDistinctSellers) reasons.push(`seulement ${s.sellers.size} vendeurs distincts (test de vente)`);

      // Dev
      const ds = this.devs.stats(s.creator, now);
      d.devRugs = ds.rugs;
      d.devLaunches24h = ds.launches24h;
      if (ds.rugs > 0) reasons.push(`dev avec ${ds.rugs} rug(s)`);
      if (ds.launches24h > c.maxDevLaunches24h) reasons.push(`dev a lancé ${ds.launches24h} tokens en 24h`);
    } catch (e) {
      reasons.push(`erreur RPC: ${(e as Error).message}`);
    }
    return { mint: s.mint, ts: now, ok: reasons.length === 0, reasons, details: d };
  }

  private async staticInfo(s: TokenState): Promise<StaticInfo> {
    const cached = this.staticCache.get(s.mint);
    if (cached) return cached;
    const acc = await this.rpc.call<{ value: any }>('getAccountInfo', [s.mint, { encoding: 'jsonParsed' }]);
    if (!acc.value) throw new Error('mint introuvable');
    const info = acc.value.data?.parsed?.info ?? {};
    const dangerous: string[] = [];
    let taxPct = 0;
    for (const ext of (info.extensions ?? []) as { extension: string; state?: any }[]) {
      switch (ext.extension) {
        case 'transferFeeConfig': {
          const bps = Math.max(ext.state?.newerTransferFee?.transferFeeBasisPoints ?? 0, ext.state?.olderTransferFee?.transferFeeBasisPoints ?? 0);
          taxPct = bps / 100;
          break;
        }
        case 'transferHook':
          if (ext.state?.programId) dangerous.push('transferHook');
          break;
        case 'permanentDelegate':
          if (ext.state?.delegate) dangerous.push('permanentDelegate');
          break;
        case 'nonTransferable':
          dangerous.push('nonTransferable');
          break;
        case 'defaultAccountState':
          if (ext.state?.accountState === 'frozen') dangerous.push('defaultFrozen');
          break;
        case 'pausableConfig':
          if (ext.state?.authority) dangerous.push('pausable');
          break;
      }
    }
    const decimals = Number(info.decimals ?? 6);
    const st: StaticInfo = {
      mintRevoked: info.mintAuthority == null,
      freezeRevoked: info.freezeAuthority == null,
      tokenProgram: acc.value.owner === TOKEN_2022 ? 'token-2022' : 'spl-token',
      taxPct,
      dangerous,
      supply: Number(info.supply ?? 0) / 10 ** decimals || 1_000_000_000,
    };
    // Les autorités révoquées ne peuvent plus revenir : on peut garder en cache
    if (st.mintRevoked && st.freezeRevoked) this.staticCache.set(s.mint, st);
    return st;
  }

  /**
   * Plus gros détenteurs, hors comptes appartenant à un programme (courbe, pool PumpSwap...).
   * Un wallet normal appartient au System Program ; un pool appartient à son programme.
   */
  private async largestHolders(mint: string): Promise<{ owner: string; amount: number }[]> {
    const largest = await this.rpc.call<{ value: { address: string; uiAmount: number | null }[] }>('getTokenLargestAccounts', [mint]);
    const addrs = largest.value.map((a) => a.address);
    if (!addrs.length) return [];
    const infos = await this.rpc.call<{ value: any[] }>('getMultipleAccounts', [addrs, { encoding: 'jsonParsed' }]);
    const owners = infos.value.map((acc) => acc?.data?.parsed?.info?.owner as string | undefined);
    await this.classifyOwners(owners.filter((o): o is string => Boolean(o)));
    const byOwner = new Map<string, number>();
    owners.forEach((owner, i) => {
      if (!owner || this.ownerKind.get(owner) !== 'wallet') return;
      byOwner.set(owner, (byOwner.get(owner) ?? 0) + (largest.value[i].uiAmount ?? 0));
    });
    return [...byOwner.entries()].map(([owner, amount]) => ({ owner, amount })).sort((a, b) => b.amount - a.amount);
  }

  private async classifyOwners(owners: string[]) {
    if (this.ownerKind.size > 20_000) this.ownerKind.clear();
    const unknown = [...new Set(owners)].filter((o) => !this.ownerKind.has(o));
    if (!unknown.length) return;
    const r = await this.rpc.call<{ value: any[] }>('getMultipleAccounts', [unknown, { encoding: 'base64', dataSlice: { offset: 0, length: 0 } }]);
    unknown.forEach((o, i) => {
      const acc = r.value[i];
      // compte inexistant (0 SOL) ou détenu par le System Program = wallet
      this.ownerKind.set(o, !acc || acc.owner === SYSTEM_PROGRAM ? 'wallet' : 'program');
    });
  }

  /** Wallets liés : achats dans le slot du lancement (+1) et wallets financés par la même source */
  private async bundleWallets(s: TokenState, st: StaticInfo, topOwners: string[]): Promise<Set<string>> {
    const out = new Set<string>();

    // 1) Achats dans le même slot que la création
    if (s.bondingCurveKey) {
      try {
        const sigs = await this.oldestSignatures(s.bondingCurveKey);
        if (sigs.length) {
          st.createSlot ??= sigs[0].slot;
          for (const sg of sigs) {
            if (sg.slot > st.createSlot + 1) break;
            const w = s.earlySigs.get(sg.signature);
            if (w) out.add(w);
          }
        }
      } catch (e) {
        log.debug(`bundle slot check ${s.mint}: ${(e as Error).message}`);
      }
    }

    // 2) Wallets du top 10 financés par la même source (ou par le dev)
    if (this.cfg.safety.deepBundleCheck) {
      const candidates = [...new Set([...topOwners, ...out])].filter((w) => w !== s.creator).slice(0, 15);
      const funders = await Promise.all(candidates.map((w) => this.funderOf(w)));
      const groups = new Map<string, string[]>();
      candidates.forEach((w, i) => {
        const f = funders[i];
        if (!f) return;
        if (f === s.creator) out.add(w);
        groups.set(f, [...(groups.get(f) ?? []), w]);
      });
      for (const ws of groups.values()) if (ws.length >= 2) ws.forEach((w) => out.add(w));
    }
    return out;
  }

  /** Signatures les plus anciennes d'un compte (ordre chronologique) */
  private async oldestSignatures(address: string): Promise<{ signature: string; slot: number; err: unknown }[]> {
    type Sig = { signature: string; slot: number; err: unknown };
    let page = await this.rpc.call<Sig[]>('getSignaturesForAddress', [address, { limit: 1000 }]);
    for (let i = 0; i < 2 && page.length === 1000; i++) {
      const before = page[page.length - 1].signature;
      const next = await this.rpc.call<Sig[]>('getSignaturesForAddress', [address, { limit: 1000, before }]);
      if (!next.length) break;
      page = next;
    }
    return page.filter((x) => !x.err).reverse();
  }

  /** Première source de SOL d'un wallet (heuristique sur ses 25 plus anciennes transactions visibles) */
  private async funderOf(wallet: string): Promise<string | null> {
    if (this.funderCache.has(wallet)) return this.funderCache.get(wallet)!;
    if (this.funderCache.size > 20_000) this.funderCache.clear();
    let funder: string | null = null;
    try {
      const sigs = await this.rpc.call<{ signature: string }[]>('getSignaturesForAddress', [wallet, { limit: 25 }]);
      const oldest = sigs[sigs.length - 1];
      if (oldest) {
        const tx = await this.rpc.call<any>('getTransaction', [oldest.signature, { encoding: 'jsonParsed', maxSupportedTransactionVersion: 0 }]);
        for (const ix of tx?.transaction?.message?.instructions ?? []) {
          const p = ix.parsed;
          if (p?.type === 'transfer' && p.info?.destination === wallet && p.info?.lamports) {
            funder = p.info.source;
            break;
          }
        }
      }
    } catch (e) {
      log.debug(`funderOf ${wallet}: ${(e as Error).message}`);
    }
    this.funderCache.set(wallet, funder);
    return funder;
  }
}
