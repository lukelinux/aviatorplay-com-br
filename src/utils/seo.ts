import { SITE, PUBLISHER, AUTHORS } from '../data/site';
import type { PageEntry } from '../data/pages';

/** URL absoluta HTTPS com barra final (política de trailing slash: always). */
export function absoluteUrl(path: string): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  const withSlash = clean.endsWith('/') || /\.[a-z0-9]+$/i.test(clean) ? clean : `${clean}/`;
  return new URL(withSlash, SITE.url).href;
}

/** Formata data ISO (AAAA-MM-DD) em pt-BR por extenso, sem depender do fuso. */
export function formatDatePtBr(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  const months = [
    'janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho',
    'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro',
  ];
  return `${d} de ${months[m - 1]} de ${y}`;
}

export type JsonLd = Record<string, unknown>;

/** Entidades citadas na página (schema.org about/mentions). Só dados com fonte. */
export interface PageEntities {
  about?: JsonLd[];
  mentions?: JsonLd[];
}

/** Jogo como entidade schema.org/Game; a desenvolvedora entra como Organization. */
export function gameEntity(g: { name: string; url?: string; provider: string | null; providerUrl?: string }): JsonLd {
  return {
    '@type': 'Game',
    name: g.name,
    ...(g.url ? { url: g.url } : {}),
    genre: 'Crash game',
    ...(g.provider
      ? { author: { '@type': 'Organization', name: g.provider, ...(g.providerUrl ? { url: g.providerUrl } : {}) } }
      : {}),
  };
}

export const MP_1394_ENTITY: JsonLd = {
  '@type': 'Legislation',
  name: 'Medida Provisória nº 1.394, de 25 de setembro de 2026',
  legislationIdentifier: 'MP 1.394/2026',
  legislationJurisdiction: 'BR',
};

const CRASH_GAME_CONCEPT: JsonLd = { '@type': 'Thing', name: 'Crash game', alternateName: 'Jogo crash' };
export { CRASH_GAME_CONCEPT };

function withEntities(schema: JsonLd, e?: PageEntities): JsonLd {
  if (e?.about?.length) schema.about = e.about.length === 1 ? e.about[0] : e.about;
  if (e?.mentions?.length) schema.mentions = e.mentions;
  return schema;
}

export interface Crumb {
  name: string;
  path: string;
}

export function breadcrumbSchema(crumbs: Crumb[]): JsonLd {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${absoluteUrl(crumbs[crumbs.length - 1].path)}#breadcrumb`,
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.path),
    })),
  };
}

export function websiteSchema(): JsonLd {
  return {
    '@type': 'WebSite',
    '@id': `${SITE.url}/#website`,
    url: `${SITE.url}/`,
    name: SITE.name,
    inLanguage: SITE.locale,
    description: SITE.description,
  };
}

/** Organization só é emitida com publisher real confirmado (brief 01). */
export function organizationSchema(): JsonLd | null {
  if (!PUBLISHER.confirmed || !PUBLISHER.legalName) return null;
  return {
    '@type': 'Organization',
    '@id': `${SITE.url}/#organization`,
    name: SITE.name,
    legalName: PUBLISHER.legalName,
    url: `${SITE.url}/`,
  };
}

export function webPageSchema(page: PageEntry, opts: { hasBreadcrumb: boolean; entities?: PageEntities }): JsonLd {
  const url = absoluteUrl(page.path);
  return withEntities({
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: page.h1,
    headline: page.h1,
    description: page.description,
    inLanguage: SITE.locale,
    isPartOf: { '@id': `${SITE.url}/#website` },
    dateModified: SITE.contentVersionDate,
    ...(opts.hasBreadcrumb ? { breadcrumb: { '@id': `${url}#breadcrumb` } } : {}),
  }, opts.entities);
}

/**
 * Article: author e publisher só entram quando confirmados. datePublished só
 * será definido no lançamento real; até lá apenas dateModified (versão do texto).
 */
export function articleSchema(page: PageEntry, entities?: PageEntities): JsonLd {
  const url = absoluteUrl(page.path);
  const org = organizationSchema();
  const schema: JsonLd = {
    '@type': 'Article',
    '@id': `${url}#article`,
    headline: page.h1,
    description: page.description,
    inLanguage: SITE.locale,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    isPartOf: { '@id': `${SITE.url}/#website` },
    dateModified: SITE.contentVersionDate,
  };
  if (page.image) {
    schema.image = absoluteUrl(page.image.src);
  }
  if (AUTHORS.length > 0) {
    schema.author = AUTHORS.map((a) => personSchema(a));
  }
  if (org) schema.publisher = { '@id': `${SITE.url}/#organization` };
  return withEntities(schema, entities);
}

export function personSchema(a: (typeof AUTHORS)[number]): JsonLd {
  return {
    '@type': 'Person',
    '@id': `${absoluteUrl(a.profileUrl)}#person`,
    name: a.name,
    ...(a.fullName ? { alternateName: a.fullName } : {}),
    url: absoluteUrl(a.profileUrl),
    jobTitle: a.jobTitle,
    knowsAbout: ['Loterias', 'Apostas', 'Jogos legalizados', 'Regulamentação de jogos no Brasil', 'Jogo responsável'],
    ...(a.affiliations.length ? { affiliation: a.affiliations.map((name) => ({ '@type': 'Organization', name })) } : {}),
    ...(a.awards.length ? { award: a.awards } : {}),
    ...(a.sameAs.length ? { sameAs: a.sameAs } : {}),
    ...(a.photo ? { image: absoluteUrl(a.photo.src) } : {}),
  };
}

export function graph(...nodes: (JsonLd | null)[]): JsonLd {
  return { '@context': 'https://schema.org', '@graph': nodes.filter(Boolean) };
}
