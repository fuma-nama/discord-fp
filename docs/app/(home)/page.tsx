import { content, HomePage } from '@/components/home-page';

export const metadata = {
  title: { absolute: `${content.name}: ${content.title}` },
  description: content.description,
};

export default function Page() {
  return <HomePage />;
}
