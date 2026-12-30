import { defineDocs } from 'fumadocs-mdx/macro';
import { metaSchema, pageSchema } from 'fumapress/schema';

export const docs = defineDocs({
  dir: 'content/docs',
  docs: { schema: pageSchema, lastModified: true },
  meta: { schema: metaSchema },
});
