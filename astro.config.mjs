// Astro config: wires the Tailwind v4 Vite plugin into the build.
// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // Update after first Cloudflare deploy if you use a custom domain.
  site: 'https://bsis.workers.dev',
  vite: {
    plugins: [tailwindcss()]
  }
});
