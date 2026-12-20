import assert from 'node:assert/strict';
import { test } from 'node:test';
import { Keypair, PublicKey, SystemProgram, TransactionMessage, VersionedTransaction } from '@solana/web3.js';
import bs58 from 'bs58';
import { keypairFromBase58, signTransaction } from '../web/src/live.js';
import { b58decode, b58encode } from '../src/util/base58.js';

test('base58 : aller-retour identique à la bibliothèque de référence', () => {
  const kp = Keypair.generate();
  assert.equal(b58encode(kp.secretKey), bs58.encode(kp.secretKey));
  assert.deepEqual([...b58decode(bs58.encode(kp.secretKey))], [...kp.secretKey]);
});

test('signature d’une transaction v0 depuis le navigateur : valide pour Solana', () => {
  const kp = Keypair.generate();
  const msg = new TransactionMessage({
    payerKey: kp.publicKey,
    recentBlockhash: bs58.encode(new Uint8Array(32).fill(7)),
    instructions: [SystemProgram.transfer({ fromPubkey: kp.publicKey, toPubkey: new PublicKey('11111111111111111111111111111112'), lamports: 1 })],
  }).compileToV0Message();
  const raw = new VersionedTransaction(msg).serialize(); // signature vide, comme renvoyée par PumpPortal
  const ours = keypairFromBase58(bs58.encode(kp.secretKey));
  assert.equal(ours.publicKey, kp.publicKey.toBase58());
  const sig = signTransaction(raw, ours.secretKey);

  const ref = new VersionedTransaction(msg);
  ref.sign([kp]);
  assert.equal(sig, bs58.encode(ref.signatures[0]));
  assert.deepEqual([...raw], [...ref.serialize()]);
});
