import defaultMdxComponents from 'fumadocs-ui/mdx';
import type { MDXComponents } from 'mdx/types';
import { TypeTable } from 'fumadocs-ui/components/type-table';
import { File, Files, Folder } from 'fumadocs-ui/components/files';
import * as Twoslash from 'fumadocs-twoslash/ui';

export default {
  ...defaultMdxComponents,
  ...Twoslash,
  TypeTable,
  File,
  Files,
  Folder,
} satisfies MDXComponents;
