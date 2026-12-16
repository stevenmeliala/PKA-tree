import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createClient, type SanityClient } from '@sanity/client';
import { getCliClient } from 'sanity/cli';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const studioDir = path.resolve(__dirname, '..');
const rootDir = path.resolve(studioDir, '..');

// Load studio/.env if present (Node 20.12+ / 24 supports process.loadEnvFile)
const envPath = path.join(studioDir, '.env');
if (fs.existsSync(envPath) && typeof process.loadEnvFile === 'function') {
  process.loadEnvFile(envPath);
}

function resolveClient(): SanityClient {
  const token = process.env.SANITY_API_WRITE_TOKEN?.trim();
  const projectId = process.env.SANITY_STUDIO_PROJECT_ID?.trim();
  const dataset = process.env.SANITY_STUDIO_DATASET?.trim() || 'production';

  if (token && projectId) {
    return createClient({
      projectId,
      dataset,
      apiVersion: '2025-01-01',
      token,
      useCdn: false,
    });
  }

  try {
    return getCliClient({ apiVersion: '2025-01-01' });
  } catch {
    console.error(
      [
        'Missing Sanity credentials for seeding.',
        'Either run via Sanity CLI: cd studio && npx sanity exec scripts/seed.ts --with-user-token',
        'Or set SANITY_STUDIO_PROJECT_ID and SANITY_API_WRITE_TOKEN in studio/.env.',
      ].join('\n'),
    );
    process.exit(1);
  }
}

const client = resolveClient();

async function uploadImageAsset(relativePath: string, filename: string) {
  const fullPath = path.join(rootDir, relativePath);
  if (!fs.existsSync(fullPath)) {
    throw new Error(`Missing image file: ${fullPath}`);
  }
  const buffer = fs.readFileSync(fullPath);
  const asset = await client.assets.upload('image', buffer, {
    filename,
    contentType: 'image/jpeg',
  });
  return {
    _type: 'image' as const,
    asset: {
      _type: 'reference' as const,
      _ref: asset._id,
    },
  };
}

async function main() {
  const cfg = client.config();
  console.log(`Seeding Sanity project "${cfg.projectId}" (dataset: "${cfg.dataset}")...`);

  const [avatarImage, contactThumbImage] = await Promise.all([
    uploadImageAsset('public/images/pka-avatar.jpg', 'pka-avatar.jpg'),
    uploadImageAsset('public/images/contact-thumb.jpg', 'contact-thumb.jpg'),
  ]);

  await client.createOrReplace({
    _id: 'siteProfile',
    _type: 'siteProfile',
    title: 'Persaudaraan Kristian Agape',
    handle: 'pkausm',
    bio: 'An interdenominational Christian Fellowship led by students in USM Main Campus.',
    avatar: {
      ...avatarImage,
      alt: 'Persaudaraan Kristian Agape',
    },
    footerText: 'Persaudaraan Kristian Agape • USM Main Campus',
    theme: {
      backgroundColor: '#eceef1',
      buttonBackgroundColor: '#ffffff',
      buttonTextColor: '#000000',
      textColor: '#000000',
      buttonRadius: 8,
    },
  });

  interface SeedLinkItem {
    _id: string;
    itemType: 'header' | 'link';
    title: string;
    order: number;
    isActive: boolean;
    url?: string;
    iconType?: string;
    thumbnail?: {
      _type: 'image';
      asset: {
        _type: 'reference';
        _ref: string;
      };
    };
  }

  const items: SeedLinkItem[] = [
    {
      _id: 'link-01',
      itemType: 'header',
      title: 'Blessings! ❤️‍🔥',
      order: 1,
      isActive: true,
    },
    {
      _id: 'link-02',
      itemType: 'link',
      title: 'The Greatest Blessing (2026 PKA Christmas Celebration)',
      url: 'https://forms.gle/zDzGBmtmaJm2zL1y9',
      iconType: 'none',
      order: 2,
      isActive: true,
    },
    {
      _id: 'link-03',
      itemType: 'header',
      title: 'Official Platform',
      order: 3,
      isActive: true,
    },
    {
      _id: 'link-04',
      itemType: 'link',
      title: 'PKA Official Instagram',
      url: 'https://www.instagram.com/pkausm/',
      iconType: 'instagram',
      order: 4,
      isActive: true,
    },
    {
      _id: 'link-05',
      itemType: 'link',
      title: 'PKA Official WhatsApp Channel',
      url: 'https://chat.whatsapp.com/J59aE4DCZ5Y5ucrzCK0nr7',
      iconType: 'whatsapp',
      order: 5,
      isActive: true,
    },
    {
      _id: 'link-06',
      itemType: 'header',
      title: 'Others',
      order: 6,
      isActive: true,
    },
    {
      _id: 'link-07',
      itemType: 'link',
      title: 'PKA Survival Kit 26/27',
      url: 'https://drive.google.com/file/d/1jWnBSn-l3fKhmYbupT8QWFYR3CMDfxMX/view?usp=sharing',
      iconType: 'none',
      order: 7,
      isActive: true,
    },
    {
      _id: 'link-08',
      itemType: 'link',
      title: 'Online giving <3',
      url: 'https://drive.google.com/file/d/1MuSy7aXXL7mV5wXUpJjm5CTRP0OsCY6c/view?usp=sharing',
      iconType: 'none',
      order: 8,
      isActive: true,
    },
    {
      _id: 'link-09',
      itemType: 'link',
      title: 'Contact with us ✨',
      url: 'https://docs.google.com/forms/d/e/1FAIpQLSefEzgIAxfG4tgNqb0ZQzYpZoLmTLYHOk1zBeGJWGYW1R_HDA/viewform',
      iconType: 'image',
      thumbnail: contactThumbImage,
      order: 9,
      isActive: true,
    },
    {
      _id: 'link-10',
      itemType: 'header',
      title: 'External Resources',
      order: 10,
      isActive: true,
    },
    {
      _id: 'link-11',
      itemType: 'link',
      title: 'Our Daily Bread | Devotional Resources',
      url: 'https://odb.org/',
      iconType: 'none',
      order: 11,
      isActive: true,
    },
  ];

  const tx = client.transaction();
  for (const item of items) {
    tx.createOrReplace({
      _type: 'linkItem',
      ...item,
    });
  }
  await tx.commit();

  console.log(`Seeded siteProfile and ${items.length} linkItem documents successfully.`);
}

main().catch((err) => {
  console.error('Failed to seed Sanity dataset:', err);
  process.exit(1);
});
