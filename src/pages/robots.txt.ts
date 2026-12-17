import type { APIRoute } from 'astro';
import { isProductionBuild, SITE } from '../data/site';

/**
 * robots.txt gerado no build.
 * - Produção (branch main): permite rastreamento e aponta o sitemap.
 * - Preview/desenvolvimento: bloqueia tudo.
 * Crawlers de treinamento de modelos de IA não são liberados automaticamente:
 * ficam bloqueados até decisão explícita do responsável pelo site.
 */
const AI_TRAINING_CRAWLERS = [
  'GPTBot',
  'ClaudeBot',
  'anthropic-ai',
  'Google-Extended',
  'Applebot-Extended',
  'CCBot',
  'Bytespider',
  'meta-externalagent',
  'cohere-training-data-crawler',
];

export const GET: APIRoute = () => {
  const lines: string[] = [];
  if (isProductionBuild()) {
    for (const bot of AI_TRAINING_CRAWLERS) {
      lines.push(`User-agent: ${bot}`, 'Disallow: /', '');
    }
    lines.push('User-agent: *', 'Allow: /', 'Disallow: /aviator-login/', '', `Sitemap: ${SITE.url}/sitemap-index.xml`, '');
  } else {
    lines.push('User-agent: *', 'Disallow: /', '');
  }
  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
