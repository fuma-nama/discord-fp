import { createPress } from 'fumapress';
import { Image } from 'fumapress/image';
import { docs } from './src/lib/source';

export const app = createPress({ docs: docs.toFumadocsSource() }, { baseSlugs: ['docs'] });

export default app.config({
  site: {
    name: 'Discord-FP',
    git: { user: 'SonMooSans', repo: 'discord-fp', branch: 'main' },
  },
  head: [{ tag: 'link', attrs: { rel: 'icon', href: '/logo.png' } }],
  ui: {
    layoutProps: {
      nav: {
        title: (
          <>
            <Image src="/logo.png" width={500} height={500} className="size-8 rounded-md" alt="" />
            Discord-FP
          </>
        ),
      },
    },
  },
});
