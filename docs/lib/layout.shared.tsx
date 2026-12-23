import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { appName, gitConfig, logoPath } from './shared';

// the mark of the logo, in the green to cyan gradient of `document/logo.png`
function Logo() {
  return (
    <svg viewBox="-8 -8 256 256" className="size-5 shrink-0" aria-hidden>
      <defs>
        <linearGradient id="discord-fp-mark" x1="0.05" y1="1" x2="1" y2="0.1">
          <stop offset="0" stopColor="#3dff2a" />
          <stop offset="0.5" stopColor="#00ffc8" />
          <stop offset="1" stopColor="#00f2ff" />
        </linearGradient>
      </defs>
      <path fill="url(#discord-fp-mark)" d={logoPath} />
    </svg>
  );
}

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      // JSX supported
      title: (
        <>
          <Logo />
          {appName}
        </>
      ),
    },
    githubUrl: `https://github.com/${gitConfig.user}/${gitConfig.repo}`,
  };
}
