import type { ReactNode } from 'react';
import { HomeLayout } from 'fumadocs-ui/layouts/home';
import { getPressContext, type WakuRouteProps } from 'fumapress';
import type { app } from '../../press.config';

export default async function Layout({
  lang,
  children,
}: WakuRouteProps<typeof app> & { children: ReactNode }) {
  const layoutProps = await getPressContext<typeof app>().getLayoutProps({ lang });
  // the Home Layout takes these props, the others are for docs layouts
  const { nav, links, githubUrl, themeSwitch, searchToggle } = layoutProps;
  const home = { nav, links, githubUrl, themeSwitch, searchToggle };

  return <HomeLayout {...home}>{children}</HomeLayout>;
}
