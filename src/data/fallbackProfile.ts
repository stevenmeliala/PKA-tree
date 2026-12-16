import type { LinkItem, ProfilePayload, SiteProfile } from '../types/profile';

export const DEFAULT_PROFILE: SiteProfile = {
  title: 'Persaudaraan Kristian Agape',
  handle: 'pkausm',
  bio: 'An interdenominational Christian Fellowship led by students in USM Main Campus.',
  avatarUrl: '/images/pka-avatar.jpg',
  avatarAlt: 'Persaudaraan Kristian Agape',
  footerText: 'Persaudaraan Kristian Agape • USM Main Campus',
  theme: {
    backgroundColor: '#eceef1',
    buttonBackgroundColor: '#ffffff',
    buttonTextColor: '#000000',
    textColor: '#000000',
    buttonRadius: 8,
  },
};

export const DEFAULT_ITEMS: LinkItem[] = [
  {
    id: 'link-01',
    itemType: 'header',
    title: 'Blessings! ❤️‍🔥',
    iconType: 'none',
    order: 1,
  },
  {
    id: 'link-02',
    itemType: 'link',
    title: 'The Greatest Blessing (2026 PKA Christmas Celebration)',
    url: 'https://forms.gle/zDzGBmtmaJm2zL1y9',
    iconType: 'none',
    order: 2,
  },
  {
    id: 'link-03',
    itemType: 'header',
    title: 'Official Platform',
    iconType: 'none',
    order: 3,
  },
  {
    id: 'link-04',
    itemType: 'link',
    title: 'PKA Official Instagram',
    url: 'https://www.instagram.com/pkausm/',
    iconType: 'instagram',
    order: 4,
  },
  {
    id: 'link-05',
    itemType: 'link',
    title: 'PKA Official WhatsApp Channel',
    url: 'https://chat.whatsapp.com/J59aE4DCZ5Y5ucrzCK0nr7',
    iconType: 'whatsapp',
    order: 5,
  },
  {
    id: 'link-06',
    itemType: 'header',
    title: 'Others',
    iconType: 'none',
    order: 6,
  },
  {
    id: 'link-07',
    itemType: 'link',
    title: 'PKA Survival Kit 26/27',
    url: 'https://drive.google.com/file/d/1jWnBSn-l3fKhmYbupT8QWFYR3CMDfxMX/view?usp=sharing',
    iconType: 'none',
    order: 7,
  },
  {
    id: 'link-08',
    itemType: 'link',
    title: 'Online giving <3',
    url: 'https://drive.google.com/file/d/1MuSy7aXXL7mV5wXUpJjm5CTRP0OsCY6c/view?usp=sharing',
    iconType: 'none',
    order: 8,
  },
  {
    id: 'link-09',
    itemType: 'link',
    title: 'Contact with us ✨',
    url: 'https://docs.google.com/forms/d/e/1FAIpQLSefEzgIAxfG4tgNqb0ZQzYpZoLmTLYHOk1zBeGJWGYW1R_HDA/viewform',
    iconType: 'image',
    thumbnailUrl: '/images/contact-thumb.jpg',
    order: 9,
  },
  {
    id: 'link-10',
    itemType: 'header',
    title: 'External Resources',
    iconType: 'none',
    order: 10,
  },
  {
    id: 'link-11',
    itemType: 'link',
    title: 'Our Daily Bread | Devotional Resources',
    url: 'https://odb.org/',
    iconType: 'none',
    order: 11,
  },
];

export const FALLBACK_DATA: ProfilePayload = {
  profile: DEFAULT_PROFILE,
  items: DEFAULT_ITEMS,
  source: 'fallback',
};
