import { signOut, type User } from 'firebase/auth';
import { useAppStore } from '../../store/appStore';
import { auth } from '../../lib/firebase';
import {
  acceptInvite,
  createInvite,
  saveNavigationPreferences as saveNavigationPreferencesDoc,
  savePrivacy,
  unlinkPartner,
} from './profileRepository';
import { disablePushNotifications, enablePushNotifications } from '../../lib/messaging';
import { downloadExport } from './exportData';
import type { PrivacySettings } from '../../types';
import type { NavOrderSettings, VisibleTabSettings } from '../../lib/navigation';

interface ProfileActionOptions {
  user: User | null;
  fs: boolean;
  pushEnabled: boolean;
  onPushChange: (enabled: boolean) => void;
}

export function useProfileActions({ user, fs, pushEnabled, onPushChange }: ProfileActionOptions) {
  const store = useAppStore();

  const handleSignOut = async () => {
    if (auth) await signOut(auth);
    store.setProfileOpen(false);
  };

  const handleToggleNotifications = async () => {
    if (!user) return;
    if (pushEnabled) {
      const ok = await disablePushNotifications(user.uid);
      if (ok) onPushChange(false);
      store.flash(ok ? 'Daily summary turned off' : 'Could not turn off notifications. Try again.');
      return;
    }
    const ok = await enablePushNotifications(user.uid);
    if (ok) {
      onPushChange(true);
      store.flash('Daily summary turned on');
    } else if (typeof Notification !== 'undefined' && Notification.permission === 'denied') {
      store.flash('Notifications are blocked. Allow them in your browser settings.');
    } else {
      store.flash('Notifications are not available on this device.');
    }
  };

  const exportData = () => {
    downloadExport(store.yleData);
    store.flash('Export downloaded');
  };

  const togglePrivacy = (key: keyof PrivacySettings) => {
    if (fs && user) {
      const next = { ...store.yleData.privacy, [key]: !store.yleData.privacy[key] };
      void savePrivacy(user.uid, next);
    } else {
      store.setYleData((d) => ({ ...d, privacy: { ...d.privacy, [key]: !d.privacy[key] } }));
    }
  };

  const saveNavigationPreferences = (visibleTabs: VisibleTabSettings, navOrder: NavOrderSettings) => {
    if (user) {
      store.setNavigationPreferencesForAccount(user.uid, { visibleTabs, navOrder });
    } else {
      store.saveNavigationPreferences(visibleTabs, navOrder);
    }
    if (fs && user) {
      void saveNavigationPreferencesDoc(user.uid, { visibleTabs, navOrder });
    }
  };

  const createPartnerInvite = user ? () => createInvite(user.uid) : undefined;
  const acceptPartnerInvite = user ? (code: string) => acceptInvite(code, user.uid) : undefined;

  const unlinkCurrentPartner = user && store.meProfile.partnerId
    ? async () => {
        store.setConfirm({
          title: 'Unlink partner?',
          message: 'Are you sure you want to disconnect from your partner?',
          onConfirm: () => {
            void unlinkPartner(user.uid, store.meProfile.partnerId!);
            store.clearConfirm();
          },
        });
      }
    : undefined;

  return {
    handleSignOut,
    handleToggleNotifications,
    exportData,
    togglePrivacy,
    saveNavigationPreferences,
    createPartnerInvite,
    acceptPartnerInvite,
    unlinkCurrentPartner,
  };
}
