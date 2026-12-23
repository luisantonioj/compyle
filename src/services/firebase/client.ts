import { collection, doc } from 'firebase/firestore';
import { db } from '../../lib/firebase';

export const userCollection = (uid: string, name: string) => collection(db!, 'users', uid, name);
export const userDoc = (uid: string, name: string, id: string) => doc(db!, 'users', uid, name, id);
export const rootUserDoc = (uid: string) => doc(db!, 'users', uid);
export const userSettingsDoc = (uid: string, name: string, id: string) => doc(db!, 'users', uid, name, id);
export const topLevelDoc = (collectionName: string, id: string) => doc(db!, collectionName, id);

const isPlainObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && Object.getPrototypeOf(value) === Object.prototype;

const stripValue = (value: unknown): unknown => {
  if (Array.isArray(value)) return value.map(stripValue);
  // Leave Firestore sentinels, Timestamps and other class instances untouched.
  return isPlainObject(value) ? stripUndefined(value) : value;
};

/** Firestore rejects `undefined` at any depth, so drop those keys before a write. */
export const stripUndefined = (obj: object): Record<string, unknown> =>
  Object.fromEntries(
    Object.entries(obj)
      .filter(([, value]) => value !== undefined)
      .map(([key, value]) => [key, stripValue(value)]),
  );

