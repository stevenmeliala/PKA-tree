import type { StructureResolver } from 'sanity/structure';

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Content')
    .items([
      S.listItem()
        .title('Site Profile & Theme')
        .id('siteProfile')
        .child(S.document().schemaType('siteProfile').documentId('siteProfile')),
      S.divider(),
      S.documentTypeListItem('linkItem').title('Links & Sections'),
    ]);
