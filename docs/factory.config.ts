import { defineConfig } from '@fumadocs/factory';
import { pressSource } from 'fumapress/factory';
import press from './press.config';

export default defineConfig({
  source: pressSource(press),
  // what the agent can edit, relative to the root of the repository
  include: ['docs/content', 'docs/public'],
  // commands that have to pass
  checks: ['npm run types:check'],
});
