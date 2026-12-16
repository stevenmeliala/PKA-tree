import { createClient } from '@sanity/client';
import { createImageUrlBuilder, type SanityImageSource } from '@sanity/image-url';

const rawProjectId = import.meta.env.VITE_SANITY_PROJECT_ID?.trim() || '';
const dataset = import.meta.env.VITE_SANITY_DATASET?.trim() || 'production';
const apiVersion = import.meta.env.VITE_SANITY_API_VERSION?.trim() || '2025-01-01';

export const isSanityConfigured =
  Boolean(rawProjectId) &&
  rawProjectId !== 'your-project-id' &&
  /^[a-z0-9-]+$/.test(rawProjectId);

export const sanityClient = isSanityConfigured
  ? createClient({
      projectId: rawProjectId,
      dataset,
      apiVersion,
      useCdn: true,
    })
  : null;

const builder = sanityClient ? createImageUrlBuilder(sanityClient) : null;

export function urlFor(source: SanityImageSource) {
  if (!builder) {
    throw new Error('Sanity image URL builder requested when Sanity is not configured.');
  }
  return builder.image(source).auto('format').fit('crop');
}
