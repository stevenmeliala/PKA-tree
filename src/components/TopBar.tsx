import { useEffect } from 'react';
import { subscribeThemeStorageSync, toggleColorScheme } from '../lib/theme';
import { MoonIcon, ShareOutIcon, SunIcon } from './Icons';

interface TopBarProps {
  onShareProfile: () => void;
}

export function TopBar({ onShareProfile }: TopBarProps) {
  useEffect(() => {
    return subscribeThemeStorageSync();
  }, []);

  return (
    <header className="pointer-events-none fixed top-0 left-0 right-0 z-20 w-full sm:absolute sm:top-0">
      <div className="mx-auto flex max-w-[var(--profile-container-width)] items-center justify-end gap-2 px-[var(--link-gap)] py-[var(--link-gap)] sm:px-[calc(var(--link-gap)*2)]">
        <button
          type="button"
          onClick={toggleColorScheme}
          className="topbar-share-btn pointer-events-auto flex h-10 w-10 items-center justify-center rounded-2xl text-[var(--body-text)] outline outline-1 outline-[var(--topbar-outline)] focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] focus-visible:outline-none"
        >
          <span className="theme-option-to-dark items-center justify-center">
            <MoonIcon className="h-5 w-5" />
            <span className="sr-only">Switch to dark theme</span>
          </span>
          <span className="theme-option-to-light items-center justify-center">
            <SunIcon className="h-5 w-5" />
            <span className="sr-only">Switch to light theme</span>
          </span>
        </button>

        <button
          type="button"
          onClick={onShareProfile}
          aria-label="Share profile"
          className="topbar-share-btn pointer-events-auto flex h-10 w-10 items-center justify-center rounded-2xl text-[var(--body-text)] outline outline-1 outline-[var(--topbar-outline)] focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] focus-visible:outline-none"
        >
          <ShareOutIcon className="h-5 w-5" />
        </button>
      </div>
    </header>
  );
}
