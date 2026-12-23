import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const setDoc = vi.hoisted(() => vi.fn());
vi.mock('./firebase', () => ({ IS_CONFIGURED: true, db: {} }));
vi.mock('firebase/firestore', () => ({
  doc: (_db: unknown, ...path: string[]) => path.join('/'),
  setDoc,
  deleteField: () => 'DELETE',
  serverTimestamp: () => 'NOW',
}));

import { disablePushNotifications, isPushEnabled } from './messaging';

const unsubscribe = vi.fn();
let subscription: { unsubscribe: typeof unsubscribe } | null;

beforeEach(() => {
  subscription = { unsubscribe };
  setDoc.mockResolvedValue(undefined);
  vi.stubGlobal('PushManager', class {});
  vi.stubGlobal('Notification', { permission: 'granted' });
  Object.defineProperty(navigator, 'serviceWorker', {
    configurable: true,
    value: { getRegistration: async () => ({ pushManager: { getSubscription: async () => subscription } }) },
  });
});
afterEach(() => { vi.unstubAllGlobals(); vi.clearAllMocks(); Reflect.deleteProperty(navigator, 'serviceWorker'); });

describe('daily summary subscription', () => {
  it('is on only when this device is subscribed, not just permitted', async () => {
    expect(await isPushEnabled()).toBe(true);
    subscription = null;
    expect(await isPushEnabled()).toBe(false);
  });

  it('removes the stored subscription when turned off', async () => {
    expect(await disablePushNotifications('u')).toBe(true);
    expect(setDoc).toHaveBeenCalledWith('device_tokens/u', { subscription: 'DELETE', updated_at: 'NOW' }, { merge: true });
    expect(unsubscribe).toHaveBeenCalled();
  });

  it('stays on when the server copy cannot be removed', async () => {
    setDoc.mockRejectedValue(new Error('offline'));
    expect(await disablePushNotifications('u')).toBe(false);
    expect(unsubscribe).not.toHaveBeenCalled();
  });
});
