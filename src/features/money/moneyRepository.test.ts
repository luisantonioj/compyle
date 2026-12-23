import { afterEach, describe, expect, it, vi } from 'vitest';
import type * as Firestore from 'firebase/firestore';
import {
  normalizeBankDoc,
  normalizeBillDoc,
  normalizeDebtDoc,
  normalizeTransactionDoc,
  saveTxWithBanksBatch,
  upsertBanksBatch,
  upsertBill,
  upsertDebt,
} from './moneyRepository';
import type { BankAccount, Transaction } from '../../types';

// A real Firestore instance, so the SDK's own validation runs (it rejects
// `undefined` anywhere in a document). Only the network commit is stubbed.
vi.mock('../../lib/firebase', async () => {
  const { initializeApp } = await import('firebase/app');
  const { getFirestore } = await import('firebase/firestore');
  return { db: getFirestore(initializeApp({ projectId: 'demo-compyle', apiKey: 'demo' }, 'money-test')) };
});
vi.mock('../../services/firebase/syncTracker', () => ({ trackFirestoreWrite: vi.fn() }));
vi.mock('firebase/firestore', async (importOriginal) => {
  const actual = await importOriginal<typeof Firestore>();
  return {
    ...actual,
    writeBatch: (db: Firestore.Firestore) => {
      const batch = actual.writeBatch(db);
      batch.commit = () => Promise.resolve();
      return batch;
    },
    // Validates exactly like setDoc, without queueing a network write.
    setDoc: (ref: Firestore.DocumentReference, data: Firestore.DocumentData) => {
      actual.writeBatch(ref.firestore).set(ref, data);
      return Promise.resolve();
    },
  };
});

afterEach(() => vi.clearAllMocks());

const bank = normalizeBankDoc({
  id: 'b', name: 'Main', balance: 100, color: '#111', last4: '1234',
  categories: [{ id: 'c', name: 'Food', balance: 50, color: '#222' }],
}) as BankAccount;

describe('money writes accept documents read back from Firestore', () => {
  it('saves a transaction against an account that has categories without a budget limit', async () => {
    const tx = normalizeTransactionDoc({ id: 't', bank: 'b', cat: 'c', label: 'Lunch', amt: -10, date: '2026-01-01', time: '12:00' }) as Transaction;
    await expect(saveTxWithBanksBatch('u', tx, [bank])).resolves.toBeUndefined();
  });

  it('saves categories without a budget limit', async () => {
    await expect(upsertBanksBatch('u', [bank])).resolves.toBeUndefined();
  });

  it('saves a bill without a frequency', () => {
    const bill = normalizeBillDoc({ id: 'p', name: 'Fiber', amount: 1, due: 15, status: 'due' })!;
    expect(() => upsertBill('u', { ...bill, status: 'paid' })).not.toThrow();
  });

  it('saves a debt that was never archived', () => {
    const debt = normalizeDebtDoc({ id: 'd', name: 'Phone', total: 10, paid: 0, due: '2026-01-01', months: 2, paidMonths: 0 })!;
    expect(() => upsertDebt('u', { ...debt, paid: 5 })).not.toThrow();
  });
});
