import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import fs from 'node:fs';

const siteConfig = JSON.parse(fs.readFileSync(new URL('./site.config.json', import.meta.url), 'utf-8'));

const siteUrl = process.env.SITE_URL || siteConfig.site.url || 'https://example.github.io';
const basePath = process.env.BASE_PATH ?? siteConfig.site.basePath ?? '/';

export default defineConfig({
  site: siteUrl,
  base: basePath,
  output: 'static',
  trailingSlash: 'always',
  vite: {
    plugins: [tailwindcss()],
  },
});
