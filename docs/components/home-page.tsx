import Link from 'fumadocs-core/link';
import { CodeBlock, Pre } from 'fumadocs-ui/components/codeblock';
import type { CSSProperties } from 'react';
import { type Graphic, Hero, type Layout, type Product, Stage, Text } from './home-graphics';

interface Content {
  name: string;
  title: string;
  description: string;
  install?: string;
  product: Product;
  sections: {
    title: string;
    description: string;
    graphic: Graphic;
    link?: { title: string; href: string };
  }[];
  links: { title: string; description: string; href: string }[];
}

// The text of the home page, taken from README.md.
export const content: Content = {
  name: 'Discord-FP',
  title: 'Write type-safe slash commands as files.',
  description:
    'A file-system based framework for Discord bots: write slash and context menu commands as files, with type-safe options, autocomplete and middleware.',
  install: 'npm install @discord-fp/djs',
  product: {
    kind: 'code',
    title: 'commands/hello.ts',
    lang: 'ts',
    code: `import { options } from "@discord-fp/djs";
import { command } from "@/utils/dfp";

export default command.slash({
  description: "Say Hello to you",
  options: {
    name: options.string({
      description: "Your name",
    }),
  },
  execute: async ({ event, options }) => {
    await event.reply(\`Hello, \${options.name}\`);
  },
});`,
  },
  sections: [
    {
      title: 'Stop writing `interaction.options.get` for every option.',
      description:
        'Declare the options once and the handler receives their values: a required number is a number, an optional boolean is a boolean or null.',
      graphic: {
        kind: 'code',
        title: 'commands/hello.ts',
        lang: 'ts',
        code: `export default command.slash({
  description: "Say Hello to you",
  options: {
    enabled: options.boolean({
      description: "Enabled",
      required: false,
    }),
    number: options.number({
      description: "Example number",
      required: true,
    }),
  },
  //...
});`,
        output: {
          title: 'Type of options',
          lang: 'ts',
          code: `(parameter) options: {
    enabled: boolean | null;
    number: number;
}`,
        },
      },
      link: { title: 'Read the API', href: '/docs/api' },
    },
    {
      title: 'Middleware runs before a command and passes context.',
      description:
        'Return `next` with the context you want the handler to receive, or return nothing to stop the command from being called.',
      graphic: {
        kind: 'code',
        title: 'utils/dfp.ts',
        lang: 'ts',
        code: `import { initDiscordFP } from "@discord-fp/djs";

export const dfp = initDiscordFP();
export const command = dfp.command;

//Don't return anything to prevent calling the handler
export const protectedCommand = command.middleware(
  ({ event, next }) => {
    return next({
      ctx: { message: "hello world" },
      event,
    });
  },
);`,
      },
      link: { title: 'Add a middleware', href: '/docs/middleware' },
    },
    {
      title: 'Works with Discord.js and Discordeno, in ESM and CommonJS.',
      description:
        'Install the package for the library you already use, and import the same API from either module system.',
      graphic: {
        kind: 'parts',
        parts: [
          { title: 'Discord.js', description: '`@discord-fp/djs`' },
          { title: 'Discordeno', description: '`@discord-fp/discordeno`' },
          { title: 'ESM', description: '`import`' },
          { title: 'CommonJS', description: '`require`' },
          { title: 'TypeScript', description: 'typed options and context' },
        ],
      },
    },
    {
      title: 'Every command is a file you can find instantly.',
      description:
        'A slash command is named by its path in `commands/`, and a context menu command is a file of a few lines as well.',
      graphic: {
        kind: 'code',
        title: 'commands/Delete Message.ts',
        lang: 'ts',
        code: `import { command } from "@/utils/dfp";

export default command.message({
  async execute({ event }) {
    await event.reply("I don't wanna delete message!");
  },
});`,
      },
      link: { title: 'Write a context menu command', href: '/docs/middleware' },
    },
  ],
  links: [
    {
      title: 'Quick Start',
      description: 'Install `@discord-fp/djs` and write your first slash command.',
      href: '/docs',
    },
    {
      title: 'Slash Commands',
      description: 'Add typed options, choices, autocomplete and command groups to a slash command.',
      href: '/docs/slash-commands',
    },
    {
      title: 'Middleware',
      description: 'Run code before a command, and pass context to its handler.',
      href: '/docs/middleware',
    },
    {
      title: 'API',
      description: 'Reference for `initDiscordFP`, `command` and `options`.',
      href: '/docs/api',
    },
  ],
};

const { name, title, description, install, product, links, sections } = content;
// the product decides how the first screen is composed: a large screenshot stands under the text, code under the name,
// and anything else beside the text
let layout: Layout = 'split';
if (product.kind === 'code') layout = 'poster';
else if (product.kind === 'image' && product.width >= 1600 && product.width > product.height)
  layout = 'wide';

const voice = `text-balance wrap-break-word ${
  layout === 'poster'
    ? 'leading-[1.08] font-bold tracking-tight'
    : 'font-display leading-[1.05] font-semibold tracking-[-0.012em]'
}`;
const sizes = {
  split: 'text-4xl sm:text-5xl',
  wide: 'text-4xl sm:text-6xl',
  poster: 'text-4xl',
};
const body = 'max-w-xl text-[1.0625rem] leading-normal text-pretty';
const focus =
  'focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-current';

export function HomePage() {
  const actions = (
    <div className="flex min-w-0 flex-wrap items-center gap-x-5 gap-y-3">
      <Link
        href={links[0]?.href ?? '/docs'}
        className={`flex h-8 items-center rounded-xs bg-fd-primary px-3 text-sm text-fd-primary-foreground hover:bg-fd-primary/85 ${focus}`}
      >
        Get started
      </Link>
      {install && (
        <CodeBlock
          className="my-0 max-w-full min-w-0 rounded-xs border-0 bg-current/10 [--color-fd-muted-foreground:currentColor] *:first:top-1 *:first:right-1"
          viewportProps={{
            // the command ends before the copy button, also when it scrolls
            className: 'me-7 flex h-8 items-center py-0',
            style: { '--padding-right': '0.5rem' } as CSSProperties,
          }}
        >
          <Pre>
            <code>
              <span className="line">{install}</span>
            </code>
          </Pre>
        </CodeBlock>
      )}
    </div>
  );

  return (
    <div className="@container flex flex-1 flex-col gap-24 overflow-x-clip pb-24 [--gutter:max(1rem,calc(50cqw-var(--fd-layout-width,1400px)/2+1rem))] lg:gap-32 lg:pb-32">
      <Hero layout={layout} name={name} product={product}>
        <h1 className={`${voice} ${sizes[layout]}`}>{title}</h1>
        <div className="grid gap-7">
          <p className={body}>{description}</p>
          {actions}
        </div>
      </Hero>

      {sections.map((section, i) => (
        <section
          key={section.title}
          className={`grid items-start gap-x-16 gap-y-10 px-(--gutter) *:min-w-0 ${i % 2 ? 'lg:grid-cols-[5fr_7fr]' : 'lg:grid-cols-[7fr_5fr] lg:*:first:order-1'}`}
        >
          <div className="grid gap-6 lg:sticky lg:top-24">
            <h2 className={`${voice} text-4xl`}>{section.title}</h2>
            <p className={body}>
              <Text>{section.description}</Text>
            </p>
            {section.link && (
              <Link
                href={section.link.href}
                className={`w-fit text-sm font-medium underline decoration-fd-primary decoration-2 underline-offset-6 hover:text-fd-primary ${focus}`}
              >
                {section.link.title}
              </Link>
            )}
          </div>
          <Stage graphic={section.graphic} index={i} />
        </section>
      ))}

      <section className="grid items-start gap-x-16 gap-y-10 px-(--gutter) *:min-w-0 lg:grid-cols-[5fr_7fr]">
        <div className="grid gap-7 border-t-[1.5px] border-current pt-8 lg:pt-10">
          <h2 className={`${voice} text-4xl`}>Start using {name}</h2>
          {actions}
        </div>
        <nav aria-label="Documentation" className="divide-y border-t-[1.5px] border-t-current">
          {links.map((link) => (
            <Link
              key={link.title}
              href={link.href}
              className={`group grid gap-x-6 gap-y-1 py-5 sm:grid-cols-[2fr_3fr] ${focus}`}
            >
              <span className="font-medium underline-offset-4 group-hover:underline">
                {link.title}
              </span>
              <span className="text-pretty text-fd-muted-foreground">
                <Text>{link.description}</Text>
              </span>
            </Link>
          ))}
        </nav>
      </section>
    </div>
  );
}
