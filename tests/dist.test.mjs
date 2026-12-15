/**
 * Validação do build estático (dist/). Execute após `npm run build`:
 *   npm test
 * Sem dependências externas: usa node:test e expressões regulares sobre o HTML gerado.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const DIST = new URL('../dist/', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const SITE = 'https://aviatorplay.com.br';

/** URLs aprovadas (aba URL Architecture) + metadados aprovados (Content Briefs). */
const APPROVED = {
  '/': ['Aviator: o que é o jogo do aviãozinho', 'O que é o Aviator?'],
  '/como-funciona/': ['Como funciona o Aviator: regras e riscos', 'Como funciona o Aviator?'],
  '/aplicativo/': ['Aplicativo Aviator: identificação e segurança', 'Aplicativo Aviator: como identificar riscos'],
  '/probabilidades/': ['Probabilidades do Aviator: RTP e aleatoriedade', 'Probabilidades do Aviator'],
  '/robos-e-sinais/': ['Robôs e sinais Aviator: riscos e falsas promessas', 'Robôs e sinais Aviator funcionam?'],
  '/seguranca/': ['Aviator é confiável? Segurança e legislação', 'Aviator é confiável?'],
  '/jogo-responsavel/': ['Jogo responsável: riscos e prevenção', 'Jogo responsável e prevenção de danos'],
  '/sobre/': ['Sobre o AviatorPlay | AviatorPlay', 'Sobre o AviatorPlay'],
  '/autores/': ['Autores do AviatorPlay | AviatorPlay', 'Autores do AviatorPlay'],
  '/politica-editorial/': ['Política editorial | AviatorPlay', 'Política editorial'],
  '/contato/': ['Contato | AviatorPlay', 'Contato'],
  '/privacidade/': ['Política de privacidade | AviatorPlay', 'Política de privacidade'],
  '/termos-de-uso/': ['Termos de uso | AviatorPlay', 'Termos de uso'],
};
const GUIDES = ['/como-funciona/', '/aplicativo/', '/probabilidades/', '/robos-e-sinais/', '/seguranca/', '/jogo-responsavel/'];

/** Aba Internal Links do SEO Cluster (origem → destino). */
const REQUIRED_LINKS = [
  ...[...GUIDES, '/sobre/', '/autores/', '/politica-editorial/', '/contato/', '/privacidade/', '/termos-de-uso/'].map((d) => ['/', d]),
  ...Object.keys(APPROVED).filter((p) => p !== '/').map((p) => [p, '/']),
  ['/aplicativo/', '/seguranca/'],
  ['/robos-e-sinais/', '/probabilidades/'],
  ['/como-funciona/', '/probabilidades/'],
  ['/seguranca/', '/jogo-responsavel/'],
  ['/autores/', '/politica-editorial/'],
];

const EXTERNAL_ALLOW = [
  /^https:\/\/www\.gov\.br\//,
  /^https:\/\/www\.planalto\.gov\.br\//,
  /^https:\/\/www\.in\.gov\.br\//,
  /^https:\/\/support\.google\.com\/(googleplay|android)\//,
  /^https:\/\/cvv\.org\.br\/$/,
  /^https:\/\/www\.consumidor\.gov\.br\/$/,
];
const FORBIDDEN_SCHEMA = ['FAQPage', 'Review', 'AggregateRating', 'SoftwareApplication', 'MobileApplication', 'Offer', 'HowTo', 'Product'];

const fileFor = (p) => join(DIST, p === '/' ? 'index.html' : `${p.replace(/^\//, '')}index.html`);
const read = (p) => readFileSync(fileFor(p), 'utf8');
const decode = (s) =>
  s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const attr = (html, re) => {
  const m = html.match(re);
  return m ? decode(m[1]) : null;
};
const stripTags = (s) => decode(s.replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim();
const hrefs = (html) => [...html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)].map((m) => decode(m[1]));
const mainHtml = (html) => html.match(/<main[\s\S]*<\/main>/)?.[0] ?? '';

function allHtmlFiles(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) out.push(...allHtmlFiles(full));
    else if (name.endsWith('.html')) out.push(full);
  }
  return out;
}

test('dist existe (rode npm run build antes)', () => {
  assert.ok(existsSync(join(DIST, 'index.html')), 'dist/index.html ausente');
});

test('exatamente as URLs aprovadas são geradas (+404); perfil condicional ausente', () => {
  for (const p of Object.keys(APPROVED)) assert.ok(existsSync(fileFor(p)), `faltando ${p}`);
  assert.ok(existsSync(join(DIST, '404.html')), '404.html ausente');
  assert.ok(!existsSync(join(DIST, 'autores', 'magnho-jose')), 'perfil condicional não pode ser publicado');
  const generated = allHtmlFiles(DIST).map((f) => f.slice(DIST.length).replace(/\\/g, '/'));
  const expected = new Set([...Object.keys(APPROVED).map((p) => (p === '/' ? 'index.html' : `${p.slice(1)}index.html`)), '404.html']);
  assert.deepEqual(generated.filter((f) => !expected.has(f)), [], 'páginas não aprovadas no build');
});

for (const [path, [title, h1]] of Object.entries(APPROVED)) {
  test(`metadados e estrutura: ${path}`, () => {
    const html = read(path);
    assert.match(html, /<html lang="pt-BR"/);
    assert.equal(attr(html, /<title>([^<]*)<\/title>/), title);
    const desc = attr(html, /<meta name="description" content="([^"]*)"/);
    assert.ok(desc && desc.length >= 50 && desc.length <= 170, `description inválida (${desc?.length})`);
    assert.equal(attr(html, /<link rel="canonical" href="([^"]*)"/), `${SITE}${path}`);
    assert.equal(attr(html, /<meta property="og:url" content="([^"]*)"/), `${SITE}${path}`);
    assert.match(attr(html, /<meta name="robots" content="([^"]*)"/) ?? '', /^index, follow/);
    assert.equal(attr(html, /<meta name="twitter:card" content="([^"]*)"/), 'summary_large_image');
    assert.match(attr(html, /<meta property="og:image" content="([^"]*)"/) ?? '', /^https:\/\/aviatorplay\.com\.br\/images\/.+\.png$/);

    const h1s = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/g)];
    assert.equal(h1s.length, 1, 'deve haver exatamente um H1');
    assert.equal(stripTags(h1s[0][1]), h1);

    // hierarquia: sem saltos (ex.: h2 → h4) e nenhum h3 antes do primeiro h2 no conteúdo principal
    const levels = [...mainHtml(html).matchAll(/<h([1-6])\b/g)].map((m) => Number(m[1]));
    let prev = 1;
    for (const l of levels) {
      assert.ok(l <= prev + 1, `salto de heading h${prev} → h${l}`);
      prev = l;
    }
    const firstH3 = levels.indexOf(3);
    if (firstH3 !== -1) assert.ok(levels.indexOf(2) !== -1 && levels.indexOf(2) < firstH3, 'h3 antes de h2');
  });

  test(`JSON-LD válido e coerente: ${path}`, () => {
    const html = read(path);
    const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
    assert.ok(blocks.length >= 1, 'sem JSON-LD');
    const types = [];
    for (const b of blocks) {
      const data = JSON.parse(b[1]);
      for (const node of data['@graph'] ?? [data]) types.push(node['@type']);
    }
    for (const t of FORBIDDEN_SCHEMA) assert.ok(!types.includes(t), `schema proibido: ${t}`);
    assert.ok(!types.includes('Organization'), 'Organization exige publisher confirmado');
    assert.ok(types.includes('WebSite'));
    if (path === '/') assert.ok(types.includes('WebPage'));
    else assert.ok(types.includes('BreadcrumbList'), 'BreadcrumbList ausente');
    if (GUIDES.includes(path)) assert.ok(types.includes('Article'), 'Article ausente em guia');
    // headline do schema = H1 visível
    const json = blocks.map((b) => b[1]).join('');
    assert.ok(json.includes(JSON.stringify(h1).slice(1, -1)), 'headline/name do schema difere do H1');
  });
}

test('links internos resolvem e usam barra final', () => {
  const bad = [];
  for (const p of Object.keys(APPROVED)) {
    for (const h of hrefs(read(p))) {
      if (!h.startsWith('/') || h.startsWith('//')) continue;
      const clean = h.split('#')[0].split('?')[0];
      const isFile = /\.[a-z0-9]+$/i.test(clean);
      if (!isFile && !clean.endsWith('/')) bad.push(`${p} → ${h} (sem barra final)`);
      const target = isFile ? join(DIST, clean.slice(1)) : fileFor(clean);
      if (!existsSync(target)) bad.push(`${p} → ${h} (quebrado)`);
    }
  }
  assert.deepEqual(bad, []);
});

test('matriz de links internos do cluster implementada', () => {
  const missing = REQUIRED_LINKS.filter(([src, dst]) => !hrefs(read(src)).includes(dst)).map(([s, d]) => `${s} → ${d}`);
  assert.deepEqual(missing, []);
});

test('nenhuma página órfã (link de entrada no conteúdo de outra página)', () => {
  const inbound = new Map(Object.keys(APPROVED).map((p) => [p, 0]));
  for (const src of Object.keys(APPROVED)) {
    for (const h of new Set(hrefs(mainHtml(read(src))))) {
      if (inbound.has(h) && h !== src) inbound.set(h, inbound.get(h) + 1);
    }
  }
  const orphans = [...inbound].filter(([p, n]) => p !== '/' && n === 0).map(([p]) => p);
  assert.deepEqual(orphans, []);
});

test('links externos apenas para fontes verificadas; sem CTA comercial', () => {
  const bad = [];
  for (const p of Object.keys(APPROVED)) {
    const html = read(p);
    for (const h of hrefs(html)) {
      if (/^https?:/.test(h) && !EXTERNAL_ALLOW.some((re) => re.test(h))) bad.push(`${p} → ${h}`);
      if (/play\.google\.com|\.apk\b|apps\.apple\.com/.test(h)) bad.push(`${p} → link de download ${h}`);
    }
    if (/<form\b/.test(html)) bad.push(`${p}: formulário`);
  }
  assert.deepEqual(bad, []);
});

test('sem JavaScript executável; imagens com alt e dimensões', () => {
  for (const p of Object.keys(APPROVED)) {
    const html = read(p);
    const scripts = [...html.matchAll(/<script\b([^>]*)>/g)].map((m) => m[1]);
    assert.ok(scripts.every((a) => /type="application\/ld\+json"/.test(a)), `${p}: script executável`);
    for (const m of html.matchAll(/<img\b([^>]*)>/g)) {
      assert.match(m[1], /\balt="[^"]+"/, `${p}: img sem alt`);
      assert.match(m[1], /\bwidth="\d+"/, `${p}: img sem width`);
      assert.match(m[1], /\bheight="\d+"/, `${p}: img sem height`);
    }
  }
});

test('títulos e descriptions únicos', () => {
  const titles = Object.keys(APPROVED).map((p) => attr(read(p), /<title>([^<]*)<\/title>/));
  const descs = Object.keys(APPROVED).map((p) => attr(read(p), /<meta name="description" content="([^"]*)"/));
  assert.equal(new Set(titles).size, titles.length);
  assert.equal(new Set(descs).size, descs.length);
});

test('autoria: candidato não confirmado não aparece no site', () => {
  for (const f of allHtmlFiles(DIST)) assert.ok(!/Magnho/i.test(readFileSync(f, 'utf8')), `${f} cita candidato não confirmado`);
});

test('sitemap contém exatamente as URLs aprovadas', () => {
  const idx = readFileSync(join(DIST, 'sitemap-index.xml'), 'utf8');
  assert.match(idx, /https:\/\/aviatorplay\.com\.br\/sitemap-0\.xml/);
  const xml = readFileSync(join(DIST, 'sitemap-0.xml'), 'utf8');
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]).sort();
  assert.deepEqual(locs, Object.keys(APPROVED).map((p) => `${SITE}${p}`).sort());
});

test('robots.txt de produção: sitemap, rastreamento liberado, crawlers de treinamento de IA bloqueados', () => {
  const robots = readFileSync(join(DIST, 'robots.txt'), 'utf8');
  assert.match(robots, /Sitemap: https:\/\/aviatorplay\.com\.br\/sitemap-index\.xml/);
  assert.match(robots, /User-agent: \*\nAllow: \//);
  for (const bot of ['GPTBot', 'ClaudeBot', 'Google-Extended', 'CCBot']) {
    assert.match(robots, new RegExp(`User-agent: ${bot}\\nDisallow: /`));
  }
});

test('404: noindex e sem canonical', () => {
  const html = readFileSync(join(DIST, '404.html'), 'utf8');
  assert.match(html, /<meta name="robots" content="noindex, nofollow"/);
  assert.doesNotMatch(html, /rel="canonical"/);
});

test('Cloudflare: _headers com segurança e noindex de preview; _redirects sem redirecionamento em massa', () => {
  const headers = readFileSync(join(DIST, '_headers'), 'utf8');
  for (const h of ['Content-Security-Policy', 'X-Content-Type-Options: nosniff', 'Strict-Transport-Security', 'Referrer-Policy', 'X-Frame-Options: DENY']) {
    assert.ok(headers.includes(h), `header ausente: ${h}`);
  }
  assert.match(headers, /https:\/\/:project\.pages\.dev\/\*\n\s+X-Robots-Tag: noindex/);
  const rules = readFileSync(join(DIST, '_redirects'), 'utf8')
    .split('\n')
    .filter((l) => l.trim() && !l.trim().startsWith('#'))
    .map((l) => l.trim().split(/\s+/));
  for (const [from, to, code] of rules) {
    assert.ok(!from.includes('*') && !from.includes(':'), `regra em massa: ${from}`);
    assert.notEqual(to, '/', `redirecionamento para a home: ${from}`);
    assert.equal(code, '301');
    assert.ok(existsSync(fileFor(to)), `destino inexistente: ${to}`);
    assert.ok(!rules.some(([f]) => f === to), `cadeia de redirecionamento: ${from} → ${to}`);
  }
});
