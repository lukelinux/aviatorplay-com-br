// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const SITE_URL = 'https://aviatorplay.com.br';
const CONTENT_VERSION_DATE = new Date('2026-12-15T00:00:00Z');

/** Páginas que nunca entram no sitemap (não indexáveis ou condicionais). */
const EXCLUDED = [/\/404\/?$/, /\/contato\/(enviado|erro)\/?$/];

const isPreview =
  process.env.SITE_ENV === 'preview' ||
  (process.env.CF_PAGES_BRANCH !== undefined && process.env.CF_PAGES_BRANCH !== 'main');

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'always',
  output: 'static',
  compressHTML: true,
  build: {
    format: 'directory',
    inlineStylesheets: 'always',
  },
  integrations: [
    sitemap({
      filter: (page) => !isPreview && !EXCLUDED.some((re) => re.test(page)),
      lastmod: CONTENT_VERSION_DATE,
    }),
  ],
  devToolbar: { enabled: false },
});
