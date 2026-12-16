import { defineField, defineType } from 'sanity';

export const siteProfile = defineType({
  name: 'siteProfile',
  title: 'Site Profile & Theme',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Display Title',
      type: 'string',
      initialValue: 'Persaudaraan Kristian Agape',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'handle',
      title: 'Handle',
      type: 'string',
      initialValue: 'pkausm',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'bio',
      title: 'Bio / Description',
      type: 'text',
      rows: 3,
      initialValue:
        'An interdenominational Christian Fellowship led by students in USM Main Campus.',
    }),
    defineField({
      name: 'avatar',
      title: 'Profile Picture',
      type: 'image',
      options: {
        hotspot: true,
      },
      fields: [
        defineField({
          name: 'alt',
          title: 'Alt Text',
          type: 'string',
          initialValue: 'Persaudaraan Kristian Agape',
        }),
      ],
    }),
    defineField({
      name: 'footerText',
      title: 'Footer Note',
      type: 'string',
      description: 'Subtle footer text shown at the bottom (no ads or Linktree branding).',
      initialValue: 'Persaudaraan Kristian Agape • USM Main Campus',
    }),
    defineField({
      name: 'theme',
      title: 'Theme Settings',
      type: 'object',
      fields: [
        defineField({
          name: 'backgroundColor',
          title: 'Page Background Color (Hex)',
          type: 'string',
          initialValue: '#eceef1',
        }),
        defineField({
          name: 'buttonBackgroundColor',
          title: 'Link Button Background (Hex)',
          type: 'string',
          initialValue: '#ffffff',
        }),
        defineField({
          name: 'buttonTextColor',
          title: 'Link Button Text Color (Hex)',
          type: 'string',
          initialValue: '#000000',
        }),
        defineField({
          name: 'textColor',
          title: 'Profile & Heading Text Color (Hex)',
          type: 'string',
          initialValue: '#000000',
        }),
        defineField({
          name: 'buttonRadius',
          title: 'Button Corner Radius (px)',
          type: 'number',
          initialValue: 8,
          validation: (rule) => rule.min(0).max(32),
        }),
      ],
    }),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'handle',
      media: 'avatar',
    },
    prepare({ title, subtitle, media }) {
      return {
        title: title || 'Site Profile',
        subtitle: subtitle ? `@${subtitle}` : undefined,
        media,
      };
    },
  },
});
