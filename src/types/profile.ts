export type IconType =
  | 'none'
  | 'instagram'
  | 'whatsapp'
  | 'youtube'
  | 'facebook'
  | 'tiktok'
  | 'mail'
  | 'globe'
  | 'document'
  | 'heart'
  | 'image';

export interface ProfileTheme {
  backgroundColor: string;
  buttonBackgroundColor: string;
  buttonTextColor: string;
  textColor: string;
  buttonRadius: number;
}

export interface SiteProfile {
  title: string;
  handle: string;
  bio: string;
  avatarUrl: string;
  avatarAlt: string;
  footerText: string;
  theme: ProfileTheme;
}

export interface LinkItem {
  id: string;
  itemType: 'header' | 'link';
  title: string;
  url?: string;
  iconType: IconType;
  thumbnailUrl?: string;
  order: number;
}

export interface ProfilePayload {
  profile: SiteProfile;
  items: LinkItem[];
  source: 'sanity' | 'fallback';
}

export interface ShareTarget {
  title: string;
  url: string;
  subtitle?: string;
  isProfile?: boolean;
}
