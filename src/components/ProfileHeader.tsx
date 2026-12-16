import type { SiteProfile } from '../types/profile';

interface ProfileHeaderProps {
  profile: SiteProfile;
}

export function ProfileHeader({ profile }: ProfileHeaderProps) {
  return (
    <div className="relative z-[1] flex flex-col items-center pt-20 sm:pt-24">
      <div className="mb-4 mt-2">
        <img
          src={profile.avatarUrl}
          alt={profile.avatarAlt || profile.title}
          width={96}
          height={96}
          fetchPriority="high"
          className="h-24 w-24 rounded-full object-cover"
        />
      </div>

      <div className="mx-6 max-w-full text-center">
        <h1 className="text-center text-[1.5rem] font-semibold leading-[1.2] text-[var(--body-text)] [overflow-wrap:break-word]">
          {profile.title}
        </h1>
      </div>

      {profile.bio ? (
        <div className="mt-1 px-[calc(var(--link-gap)*3)]">
          <p className="text-balance text-center text-[16px] font-medium leading-[1.5] text-[var(--body-text)] [overflow-wrap:anywhere]">
            {profile.bio}
          </p>
        </div>
      ) : null}
    </div>
  );
}
