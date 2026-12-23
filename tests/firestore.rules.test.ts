import { readFileSync } from 'node:fs';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import {
  assertFails,
  assertSucceeds,
  initializeTestEnvironment,
  type RulesTestEnvironment,
} from '@firebase/rules-unit-testing';
import {
  collection, deleteDoc, doc, getDoc, getDocs, serverTimestamp, setDoc, Timestamp, updateDoc, writeBatch,
  type Firestore,
} from 'firebase/firestore';

let testEnv: RulesTestEnvironment;

beforeAll(async () => {
  testEnv = await initializeTestEnvironment({
    projectId: 'compyle-rules-test',
    firestore: {
      host: '127.0.0.1',
      port: 8080,
      rules: readFileSync('firestore.rules', 'utf8'),
    },
  });
});

afterAll(async () => {
  await testEnv?.cleanup();
});

describe('Firestore security rules', () => {
  beforeEach(() => testEnv.clearFirestore());

  it('allows owners to access their task documents', async () => {
    const ownerDb = testEnv.authenticatedContext('owner').firestore();
    await assertSucceeds(setDoc(doc(ownerDb, 'users/owner/tasks/task-1'), { title: 'Mine' }));
    await assertSucceeds(getDoc(doc(ownerDb, 'users/owner/tasks/task-1')));
  });

  it('blocks unlinked users from reading another user task', async () => {
    await testEnv.withSecurityRulesDisabled(async (context) => {
      await setDoc(doc(context.firestore(), 'users/owner/tasks/task-1'), { title: 'Private' });
    });

    const strangerDb = testEnv.authenticatedContext('stranger').firestore();
    await assertFails(getDoc(doc(strangerDb, 'users/owner/tasks/task-1')));
  });

  it('allows linked partners when matching privacy is visible', async () => {
    await testEnv.withSecurityRulesDisabled(async (context) => {
      const db = context.firestore();
      await setDoc(doc(db, 'users/owner'), { partnerId: 'partner' });
      await setDoc(doc(db, 'users/owner/tracker_visibility/settings'), { cal: true });
      await setDoc(doc(db, 'users/owner/tasks/task-1'), { title: 'Shared' });
    });

    const partnerDb = testEnv.authenticatedContext('partner').firestore();
    await assertSucceeds(getDoc(doc(partnerDb, 'users/owner/tasks/task-1')));
  });

  it('blocks linked partners when matching privacy is hidden', async () => {
    await testEnv.withSecurityRulesDisabled(async (context) => {
      const db = context.firestore();
      await setDoc(doc(db, 'users/owner'), { partnerId: 'partner' });
      await setDoc(doc(db, 'users/owner/tracker_visibility/settings'), { cal: false });
      await setDoc(doc(db, 'users/owner/tasks/task-1'), { title: 'Hidden' });
    });

    const partnerDb = testEnv.authenticatedContext('partner').firestore();
    await assertFails(getDoc(doc(partnerDb, 'users/owner/tasks/task-1')));
  });

  it('keeps top-level device tokens unreadable to clients', async () => {
    await testEnv.withSecurityRulesDisabled(async (context) => {
      await setDoc(doc(context.firestore(), 'device_tokens/owner'), { endpoint: 'secret' });
    });

    const ownerDb = testEnv.authenticatedContext('owner').firestore();
    await assertFails(getDoc(doc(ownerDb, 'device_tokens/owner')));
  });
});

describe('partner linking', () => {
  const HOUR = 60 * 60 * 1000;
  const as = (uid: string) => testEnv.authenticatedContext(uid).firestore() as unknown as Firestore;

  const seed = (invite?: { inviterId: string; ageMs?: number }) =>
    testEnv.withSecurityRulesDisabled(async (context) => {
      const db = context.firestore();
      await setDoc(doc(db, 'users/inviter'), { displayName: 'Inviter', partnerId: null });
      await setDoc(doc(db, 'users/acceptor'), { displayName: 'Acceptor' });
      if (invite) {
        await setDoc(doc(db, 'partner_invites/CODE2345'), {
          inviterId: invite.inviterId,
          createdAt: Timestamp.fromMillis(Date.now() - (invite.ageMs ?? 0)),
        });
      }
    });

  // The same batch the app sends from acceptInvite().
  const accept = (db: Firestore, { code = 'CODE2345', deleteInvite = true } = {}) => {
    const batch = writeBatch(db);
    batch.set(doc(db, 'users/acceptor'), { partnerId: 'inviter', acceptedInvite: code }, { merge: true });
    batch.set(doc(db, 'users/inviter'), { partnerId: 'acceptor' }, { merge: true });
    if (deleteInvite) batch.delete(doc(db, 'partner_invites', code));
    return batch.commit();
  };

  beforeEach(() => testEnv.clearFirestore());

  it('links both people when a fresh invite is accepted', async () => {
    await seed({ inviterId: 'inviter' });
    await assertSucceeds(accept(as('acceptor')));
  });

  it('blocks linking to an account without an invite', async () => {
    await seed();
    await assertFails(updateDoc(doc(as('acceptor'), 'users/inviter'), { partnerId: 'acceptor' }));
    await assertFails(accept(as('acceptor'), { deleteInvite: false }));
  });

  it('blocks using an invite that a different person created', async () => {
    await seed({ inviterId: 'someone-else' });
    await assertFails(accept(as('acceptor'), { deleteInvite: false }));
  });

  it('blocks expired invites', async () => {
    await seed({ inviterId: 'inviter', ageMs: 25 * HOUR });
    await assertFails(accept(as('acceptor')));
  });

  it('blocks accepting without using up the invite', async () => {
    await seed({ inviterId: 'inviter' });
    await assertFails(accept(as('acceptor'), { deleteInvite: false }));
  });

  it('blocks replacing an existing partner', async () => {
    await seed({ inviterId: 'inviter' });
    await testEnv.withSecurityRulesDisabled((context) =>
      setDoc(doc(context.firestore(), 'users/inviter'), { partnerId: 'current' }));
    await assertFails(accept(as('acceptor')));
  });

  it('lets people fetch an invite by code but never list them', async () => {
    await seed({ inviterId: 'inviter' });
    await assertSucceeds(getDoc(doc(as('acceptor'), 'partner_invites/CODE2345')));
    await assertFails(getDocs(collection(as('acceptor'), 'partner_invites')));
  });

  it('lets people create invites only for themselves, dated now', async () => {
    const db = as('inviter');
    await assertSucceeds(setDoc(doc(db, 'partner_invites/A'), { inviterId: 'inviter', createdAt: serverTimestamp() }));
    await assertFails(setDoc(doc(db, 'partner_invites/B'), { inviterId: 'acceptor', createdAt: serverTimestamp() }));
    await assertFails(setDoc(doc(db, 'partner_invites/C'), {
      inviterId: 'inviter',
      createdAt: Timestamp.fromMillis(Date.now() + 1000 * HOUR),
    }));
  });

  it('blocks strangers from deleting an invite', async () => {
    await seed({ inviterId: 'inviter' });
    await assertFails(deleteDoc(doc(as('acceptor'), 'partner_invites/CODE2345')));
  });

  it('lets either partner unlink', async () => {
    await testEnv.withSecurityRulesDisabled(async (context) => {
      const db = context.firestore();
      await setDoc(doc(db, 'users/inviter'), { partnerId: 'acceptor' });
      await setDoc(doc(db, 'users/acceptor'), { partnerId: 'inviter' });
    });
    const db = as('acceptor');
    const batch = writeBatch(db);
    batch.set(doc(db, 'users/acceptor'), { partnerId: null }, { merge: true });
    batch.set(doc(db, 'users/inviter'), { partnerId: null }, { merge: true });
    await assertSucceeds(batch.commit());
  });
});
