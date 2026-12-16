import { defineField, defineType } from 'sanity';

export const linkItem = defineType({
  name: 'linkItem',
  title: 'Link or Section Header',
  type: 'document',
  fields: [
    defineField({
      name: 'itemType',
      title: 'Item Type',
      type: 'string',
      options: {
        list: [
          { title: 'Link Button', value: 'link' },
          { title: 'Section Header', value: 'header' },
        ],
        layout: 'radio',
      },
      initialValue: 'link',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
      description: 'Lower numbers appear higher on the page.',
      initialValue: 100,
      validation: (rule) => rule.required().integer().min(0),
    }),
    defineField({
      name: 'isActive',
      title: 'Visible on Page',
      type: 'boolean',
      initialValue: true,
    }),
    defineField({
      name: 'url',
      title: 'Destination URL',
      type: 'url',
      hidden: ({ document }) => document?.itemType !== 'link',
      validation: (rule) =>
        rule
          .uri({
            scheme: ['http', 'https', 'mailto', 'tel'],
          })
          .custom((value, context) => {
            const doc = context.document as { itemType?: string } | undefined;
            if (doc?.itemType === 'link' && !value) {
              return 'Destination URL is required for link buttons.';
            }
            return true;
          }),
    }),
    defineField({
      name: 'iconType',
      title: 'Left Icon / Thumbnail',
      type: 'string',
      hidden: ({ document }) => document?.itemType !== 'link',
      options: {
        list: [
          { title: 'None', value: 'none' },
          { title: 'Instagram', value: 'instagram' },
          { title: 'WhatsApp', value: 'whatsapp' },
          { title: 'YouTube', value: 'youtube' },
          { title: 'Facebook', value: 'facebook' },
          { title: 'TikTok', value: 'tiktok' },
          { title: 'Email', value: 'mail' },
          { title: 'Website / Globe', value: 'globe' },
          { title: 'Document / Form', value: 'document' },
          { title: 'Heart / Giving', value: 'heart' },
          { title: 'Custom Image Thumbnail', value: 'image' },
        ],
      },
      initialValue: 'none',
    }),
    defineField({
      name: 'thumbnail',
      title: 'Custom Thumbnail Image',
      type: 'image',
      options: {
        hotspot: true,
      },
      hidden: ({ document }) =>
        document?.itemType !== 'link' || document?.iconType !== 'image',
    }),
  ],
  orderings: [
    {
      title: 'Display Order (Low to High)',
      name: 'orderAsc',
      by: [{ field: 'order', direction: 'asc' }],
    },
  ],
  preview: {
    select: {
      title: 'title',
      itemType: 'itemType',
      order: 'order',
      url: 'url',
      isActive: 'isActive',
      media: 'thumbnail',
    },
    prepare({ title, itemType, order, url, isActive, media }) {
      const prefix = order !== undefined ? `#${order}` : '';
      const status = isActive === false ? ' (Hidden)' : '';
      const kind = itemType === 'header' ? 'Section Header' : url || 'Link';
      return {
        title: `${title || 'Untitled'}${status}`,
        subtitle: `${prefix} • ${kind}`,
        media,
      };
    },
  },
});
