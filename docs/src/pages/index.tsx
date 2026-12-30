import type { WakuRouteConfig } from 'fumapress';
import { content, HomePage } from '../components/home-page';

export function getConfig() {
  return {
    data: { title: `${content.name}: ${content.title}`, description: content.description },
  } satisfies WakuRouteConfig;
}

export default HomePage;
