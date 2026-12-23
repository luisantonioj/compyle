import { fireEvent, render, screen } from '@testing-library/react';
import type { ComponentProps } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { ProfileSheet } from './ProfileSheet';
import {
  DEFAULT_NAV_ORDER,
  DEFAULT_VISIBLE_TABS,
} from '../lib/navigation';

const renderProfile = (overrides: Partial<ComponentProps<typeof ProfileSheet>> = {}) => render(
  <ProfileSheet
    onClose={vi.fn()}
    viewMode="me"
    onSwitchView={vi.fn()}
    visibleTabs={DEFAULT_VISIBLE_TABS}
    onVisibleTabToggle={vi.fn()}
    navOrder={DEFAULT_NAV_ORDER}
    onSaveNavigationPreferences={vi.fn()}
    partnerLinked={false}
    partnerName="Kyle"
    {...overrides}
  />,
);

describe('ProfileSheet navigation customization', () => {
  it('shows customization for an own account without a linked partner', () => {
    renderProfile();

    expect(screen.getByText('Customize navigation')).toBeInTheDocument();
  });

  it('shows customization for an own account with a linked partner', () => {
    renderProfile({ partnerLinked: true });

    expect(screen.getByText('Customize navigation')).toBeInTheDocument();
  });

  it('keeps customization hidden while viewing a partner account', () => {
    renderProfile({ partnerLinked: true, viewMode: 'partner' });

    expect(screen.queryByText('Customize navigation')).not.toBeInTheDocument();
  });
});

describe('ProfileSheet settings', () => {
  const privacy = { cal: true, notes: true, links: true, habits: true, money: false };

  it('lets a linked account choose what a partner can see', () => {
    const onTogglePrivacy = vi.fn();
    renderProfile({ partnerLinked: true, privacy, onTogglePrivacy });

    expect(screen.getByRole('button', { name: 'Share Money' })).toHaveAttribute('aria-pressed', 'false');
    fireEvent.click(screen.getByRole('button', { name: 'Share Notes' }));
    expect(onTogglePrivacy).toHaveBeenCalledWith('notes');
  });

  it('offers only settings that do something', () => {
    const onExport = vi.fn();
    renderProfile({ onExport });

    fireEvent.click(screen.getByRole('button', { name: /Export data/ }));
    expect(onExport).toHaveBeenCalled();
    expect(screen.queryByText('Appearance')).not.toBeInTheDocument();
    expect(screen.queryByText('Privacy mode')).not.toBeInTheDocument();
  });

  it('hides personal settings while viewing a partner', () => {
    renderProfile({ partnerLinked: true, viewMode: 'partner', privacy, onTogglePrivacy: vi.fn(), onExport: vi.fn() });

    expect(screen.queryByText('Partner sharing')).not.toBeInTheDocument();
    expect(screen.queryByText('Export data')).not.toBeInTheDocument();
    expect(screen.queryByText(/read-only/i)).not.toBeInTheDocument();
  });
});
