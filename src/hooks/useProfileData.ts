import { useEffect, useState } from 'react';
import { isImageWithAsset, type SanityImageLike } from '@sanity/image-url';
import { DEFAULT_ITEMS, DEFAULT_PROFILE, FALLBACK_DATA } from '../data/fallbackProfile';
import { PROFILE_PAGE_QUERY } from '../lib/queries';
import { isSanityConfigured, sanityClient, urlFor } from '../lib/sanity';
import type { IconType, LinkItem, ProfilePayload } from '../types/profile';

interface SanityProfileResponse {
  profile?: {
    title?: string;
    handle?: string;
    bio?: string;
    avatar?: (SanityImageLike & { alt?: string }) | null;
    footerText?: string;
    theme?: {
      backgroundColor?: string;
      buttonBackgroundColor?: string;
      buttonTextColor?: string;
      textColor?: string;
      buttonRadius?: number;
    } | null;
  } | null;
  items?: Array<{
    _id: string;
    itemType?: 'header' | 'link';
    title?: string;
    url?: string;
    iconType?: IconType;
    thumbnail?: SanityImageLike | null;
    order?: number;
  }> | null;
}

const VALID_ICON_TYPES = new Set<IconType>([
  'none',
  'instagram',
  'whatsapp',
  'youtube',
  'facebook',
  'tiktok',
  'mail',
  'globe',
  'document',
  'heart',
  'image',
]);

function normalizeIconType(value?: string): IconType {
  if (value && VALID_ICON_TYPES.has(value as IconType)) {
    return value as IconType;
  }
  return 'none';
}

export function useProfileData(): {
  data: ProfilePayload;
  isLoading: boolean;
} {
  const [data, setData] = useState<ProfilePayload>(FALLBACK_DATA);
  const [isLoading, setIsLoading] = useState<boolean>(isSanityConfigured);

  useEffect(() => {
    if (!isSanityConfigured || !sanityClient) {
      setIsLoading(false);
      return;
    }

    const controller = new AbortController();
    let active = true;

    sanityClient
      .fetch<SanityProfileResponse>(PROFILE_PAGE_QUERY, {}, { signal: controller.signal })
      .then((res) => {
        if (!active || !res) return;

        const hasProfile = Boolean(res.profile);
        const hasItems = Array.isArray(res.items) && res.items.length > 0;
        if (!hasProfile && !hasItems) {
          return;
        }

        const remoteProfile = res.profile;
        const avatarUrl = isImageWithAsset(remoteProfile?.avatar)
          ? urlFor(remoteProfile.avatar).width(192).height(192).url()
          : DEFAULT_PROFILE.avatarUrl;

        const mappedItems: LinkItem[] = hasItems
          ? res.items!.map((item, idx) => {
              const iconType = normalizeIconType(item.iconType);
              const thumbnailUrl =
                iconType === 'image' && isImageWithAsset(item.thumbnail)
                  ? urlFor(item.thumbnail).width(96).height(96).url()
                  : undefined;

              return {
                id: item._id,
                itemType: item.itemType === 'header' ? 'header' : 'link',
                title: item.title || '',
                url: item.url,
                iconType,
                thumbnailUrl,
                order: typeof item.order === 'number' ? item.order : idx + 1,
              };
            })
          : DEFAULT_ITEMS;

        setData({
          profile: {
            title: remoteProfile?.title || DEFAULT_PROFILE.title,
            handle: remoteProfile?.handle || DEFAULT_PROFILE.handle,
            bio: remoteProfile?.bio ?? DEFAULT_PROFILE.bio,
            avatarUrl,
            avatarAlt:
              remoteProfile?.avatar?.alt || remoteProfile?.title || DEFAULT_PROFILE.avatarAlt,
            footerText: remoteProfile?.footerText ?? DEFAULT_PROFILE.footerText,
            theme: {
              backgroundColor:
                remoteProfile?.theme?.backgroundColor || DEFAULT_PROFILE.theme.backgroundColor,
              buttonBackgroundColor:
                remoteProfile?.theme?.buttonBackgroundColor ||
                DEFAULT_PROFILE.theme.buttonBackgroundColor,
              buttonTextColor:
                remoteProfile?.theme?.buttonTextColor || DEFAULT_PROFILE.theme.buttonTextColor,
              textColor: remoteProfile?.theme?.textColor || DEFAULT_PROFILE.theme.textColor,
              buttonRadius:
                typeof remoteProfile?.theme?.buttonRadius === 'number'
                  ? remoteProfile.theme.buttonRadius
                  : DEFAULT_PROFILE.theme.buttonRadius,
            },
          },
          items: mappedItems,
          source: 'sanity',
        });
      })
      .catch((err) => {
        if (!active || err?.name === 'AbortError') return;
        // Silently keep FALLBACK_DATA when Sanity is unreachable or unseeded
        console.warn('Unable to reach Sanity CMS, using local PKA data:', err);
      })
      .finally(() => {
        if (active) {
          setIsLoading(false);
        }
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, []);

  return { data, isLoading };
}
