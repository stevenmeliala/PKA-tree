import { useEffect, useState } from 'react';
import { LinkCard } from './components/LinkCard';
import { ProfileHeader } from './components/ProfileHeader';
import { SectionHeader } from './components/SectionHeader';
import { ShareDialog } from './components/ShareDialog';
import { TopBar } from './components/TopBar';
import { useProfileData } from './hooks/useProfileData';
import type { ShareTarget } from './types/profile';

export function App() {
  const { data } = useProfileData();
  const { profile, items } = data;
  const [shareTarget, setShareTarget] = useState<ShareTarget | null>(null);

  useEffect(() => {
    document.title = `${profile.title} | Official Links`;
  }, [profile.title]);

  useEffect(() => {
    const root = document.documentElement.style;
    root.setProperty('--profile-bg-light', profile.theme.backgroundColor);
    root.setProperty('--button-bg-light', profile.theme.buttonBackgroundColor);
    root.setProperty('--button-text-light', profile.theme.buttonTextColor);
    root.setProperty('--body-text-light', profile.theme.textColor);
    root.setProperty('--button-style-radius', `${profile.theme.buttonRadius}px`);
  }, [profile.theme]);

  let seenHeader = false;

  return (
    <div className="relative flex min-h-[100dvh] w-full flex-col overflow-x-hidden">
      {/* Desktop outer frame backdrop */}
      <div
        aria-hidden="true"
        className="pka-desktop-backdrop fixed inset-0 -z-10 hidden sm:block"
      />

      {/* Centered Air profile sheet (full-bleed on mobile, 580px elevated card on >=640px) */}
      <div className="pka-profile-sheet relative mx-auto flex min-h-[100dvh] w-full max-w-[var(--profile-container-width)] flex-col justify-between sm:mt-10 sm:min-h-[calc(100dvh-2.5rem)]">
        <TopBar
          onShareProfile={() =>
            setShareTarget({
              title: profile.title,
              url: window.location.href,
              subtitle: `Share @${profile.handle}`,
              isProfile: true,
            })
          }
        />

        <div>
          <ProfileHeader profile={profile} />

          <main className="mt-8 px-[var(--link-gap)] pb-4 sm:px-[calc(var(--link-gap)*2)]">
            <div className="flex flex-col gap-[var(--link-gap)]">
              {items.map((item) => {
                if (item.itemType === 'header') {
                  const isFirst = !seenHeader;
                  seenHeader = true;
                  return <SectionHeader key={item.id} title={item.title} isFirst={isFirst} />;
                }

                return <LinkCard key={item.id} item={item} onShare={setShareTarget} />;
              })}
            </div>
          </main>
        </div>

        <footer className="pb-12 pt-10 text-center">
          {profile.footerText ? (
            <p className="text-[12px] font-medium text-[var(--body-text)] opacity-55">
              {profile.footerText}
            </p>
          ) : null}
        </footer>
      </div>

      <ShareDialog target={shareTarget} onClose={() => setShareTarget(null)} />
    </div>
  );
}

export default App;
