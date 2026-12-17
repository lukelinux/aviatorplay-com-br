/**
 * Validação do build estático (dist/). Execute após `npm run build`:
 *   npm test
 * Sem dependências externas: usa node:test e expressões regulares sobre o HTML gerado.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
const CTA_PATH = JSON.parse(readFileSync(new URL('../src/data/cta-redirect.json', import.meta.url), 'utf8')).path;
import { join } from 'node:path';

const DIST = new URL('../dist/', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const SITE = 'https://aviatorplay.com.br';

/** URLs aprovadas (aba URL Architecture) + metadados aprovados (Content Briefs). */
const APPROVED = {
  '/': ['Aviator: o jogo do aviãozinho original da Spribe', 'O que é o Aviator?'],
  '/como-funciona/': ['Como funciona o Aviator? Rodada e multiplicador explicados', 'Como funciona o Aviator?'],
  '/aplicativo/': ['Aplicativo Aviator: como saber se o app é falso', 'Aplicativo Aviator: como identificar riscos'],
  '/probabilidades/': ['Probabilidades do Aviator: RTP e por que não dá para prever', 'Probabilidades do Aviator'],
  '/robos-e-sinais/': ['Robô Aviator funciona? A verdade sobre sinais e preditores', 'Robôs e sinais Aviator funcionam?'],
  '/seguranca/': ['Aviator é confiável? O que diz a lei no Brasil em 2026', 'Aviator é confiável?'],
  '/jogo-responsavel/': ['Jogo responsável: sinais de alerta e onde pedir ajuda', 'Jogo responsável e prevenção de danos'],
  '/jogos-crash/': ['Jogos crash: Aviator, JetX, Spaceman e outros explicados', 'Jogos crash: como funcionam e quais são os principais'],
  '/jogos-crash/jetx/': ['JetX: como funciona o jogo do jatinho da SmartSoft', 'JetX: como funciona o jogo crash'],
  '/jogos-crash/spaceman/': ['Spaceman: como funciona o jogo do astronauta e qual o RTP', 'Spaceman: como funciona o jogo crash'],
  '/jogos-crash/aviatrix/': ['Aviatrix: como funciona o crash game de avião personalizável', 'Aviatrix: como funciona o jogo crash'],
  '/jogos-crash/space-xy/': ['Space XY: como funciona o jogo do foguete da BGaming', 'Space XY: como funciona o jogo crash'],
  '/jogos-crash/mriya/': ['Mriya: como funciona o jogo crash do avião cargueiro', 'Mriya: como funciona o jogo crash'],
  '/jogos-crash/lucky-jet/': ['Lucky Jet: como funciona e o que não é confirmado no jogo', 'Lucky Jet: como funciona o jogo crash'],
  '/jogos-crash/speed-and-cash/': ['Speed & Cash: como funciona o jogo crash e o que conferir', 'Speed & Cash: como funciona o jogo crash'],
  '/jogos-crash/rocket-queen/': ['Rocket Queen: como funciona o jogo crash e o que conferir', 'Rocket Queen: como funciona o jogo crash'],
  '/sobre/': ['Sobre o AviatorPlay: jogos crash explicados sem promessas', 'Sobre o AviatorPlay'],
  '/autores/magnho-jose/': ['Magnho José: jornalista de jogos e autor do AviatorPlay', 'Magnho José'],
  '/autores/': ['Autores do AviatorPlay: quem escreve e revisa os guias', 'Autores do AviatorPlay'],
  '/politica-editorial/': ['Política editorial do AviatorPlay: fontes e correções', 'Política editorial'],
  '/contato/': ['Contato do AviatorPlay: dúvidas e pedidos de correção', 'Contato'],
  '/privacidade/': ['Política de privacidade do AviatorPlay: sem cookies', 'Política de privacidade'],
  '/termos-de-uso/': ['Termos de uso do AviatorPlay: regras para usar o conteúdo', 'Termos de uso'],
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
  // Sites oficiais das desenvolvedoras dos jogos crash (fontes primárias) e comunicado de lançamento.
  /^https:\/\/(www\.)?(smartsoftgaming\.com|pragmaticplay\.com|aviatrix\.bet|bgaming\.com|spribe\.co|netgamenv\.com)\//,
  /^https:\/\/www\.intergameonline\.com\/igaming\/news\//,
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
  const generated = allHtmlFiles(DIST).map((f) => f.slice(DIST.length).replace(/\\/g, '/'));
  const expected = new Set([...Object.keys(APPROVED).map((p) => (p === '/' ? 'index.html' : `${p.slice(1)}index.html`)), '404.html', 'contato/enviado/index.html', 'contato/erro/index.html']);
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
      if (clean === CTA_PATH) continue; // rota de redirect do CTA fixo, testada à parte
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
    const forms = [...html.matchAll(/<form\b([^>]*)>/g)].map((m) => m[1]);
    if (forms.length && (p !== '/contato/' || forms.some((a) => !/action="\/api\/contato"/.test(a) || !/method="post"/.test(a)))) bad.push(`${p}: formulário fora do contato`);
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

test('autoria: guias assinados por Magnho José, com Person no schema', () => {
  for (const p of GUIDES) {
    const html = read(p);
    assert.match(html, /href="\/autores\/magnho-jose\/"[^>]*>Magnho José</, `${p}: assinatura ausente`);
    assert.match(html, /"@type":"Person"[^}]*"name":"Magnho José"/, `${p}: Person ausente no schema`);
  }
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
    if (from === CTA_PATH || from === CTA_PATH.replace(/\/$/, '')) continue; // redirect 302 do CTA fixo, testado à parte
    assert.ok(!from.includes('*') && !from.includes(':'), `regra em massa: ${from}`);
    assert.notEqual(to, '/', `redirecionamento para a home: ${from}`);
    assert.equal(code, '301');
    assert.ok(existsSync(fileFor(to)), `destino inexistente: ${to}`);
    assert.ok(!rules.some(([f]) => f === to), `cadeia de redirecionamento: ${from} → ${to}`);
  }
});

test('entidades: páginas de jogos crash declaram o jogo (Game) e a desenvolvedora (Organization)', () => {
  const problems = [];
  const UNVERIFIED_GAMES = ['/jogos-crash/lucky-jet/', '/jogos-crash/speed-and-cash/', '/jogos-crash/rocket-queen/'];
  for (const p of Object.keys(APPROVED).filter((x) => /^\/jogos-crash\/[^/]+\/$/.test(x) && !UNVERIFIED_GAMES.includes(x))) {
    const blocks = [...read(p).matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
    const article = blocks.flatMap((b) => b['@graph'] ?? [b]).find((n) => n['@type'] === 'Article');
    const about = article?.about;
    if (!about || about['@type'] !== 'Game' || about.author?.['@type'] !== 'Organization' || !/^https:\/\//.test(about.url ?? '')) problems.push(p);
  }
  assert.deepEqual(problems, []);
});

test('CTA do Aviator em todas as páginas indexáveis, levando só à página oficial da Spribe', () => {
  const missing = [];
  for (const p of Object.keys(APPROVED)) {
    const html = read(p);
    const m = html.match(/<section class="aviator-cta"[\s\S]*?<\/section>/);
    if (!m) { missing.push(`${p}: sem CTA`); continue; }
    const ext = hrefs(m[0]).filter((h) => /^https?:/.test(h));
    if (ext.some((h) => h !== 'https://spribe.co/games/aviator')) missing.push(`${p}: destino externo inesperado`);
  }
  for (const f of ['404.html', 'contato/enviado/index.html', 'contato/erro/index.html']) {
    if (readFileSync(join(DIST, f), 'utf8').includes('class="aviator-cta"')) missing.push(`${f}: CTA em página noindex`);
  }
  assert.deepEqual(missing, []);
});

test('CTA fixo em todas as páginas indexáveis, com botão pela rota configurada', () => {
  const cfg = JSON.parse(readFileSync(new URL('../src/data/cta-redirect.json', import.meta.url), 'utf8'));
  const bad = [];
  for (const p of Object.keys(APPROVED)) {
    const m = read(p).match(/<aside class="sticky-cta"[\s\S]*?<\/aside>/);
    if (!m) { bad.push(`${p}: sem CTA fixo`); continue; }
    const btn = m[0].match(/<a class="sticky-cta-btn"[^>]*>/)?.[0] ?? '';
    if (!btn.includes(`href="${cfg.path}"`)) bad.push(`${p}: botão fora da rota ${cfg.path}`);
    if (hrefs(m[0]).some((h) => /^https?:/.test(h))) bad.push(`${p}: link externo direto no CTA fixo`);
    if (cfg.sponsored !== /\bsponsored\b/.test(btn)) bad.push(`${p}: rel sponsored não bate com a configuração`);
    if (cfg.sponsored !== m[0].includes('Publicidade · 18+')) bad.push(`${p}: aviso de publicidade não bate com a configuração`);
  }
  for (const f of ['404.html', 'contato/enviado/index.html', 'contato/erro/index.html']) {
    if (readFileSync(join(DIST, f), 'utf8').includes('class="sticky-cta"')) bad.push(`${f}: CTA fixo em página noindex`);
  }
  assert.deepEqual(bad, []);
});

test('rota do CTA fixo: redirect 302 configurado, fora do sitemap e bloqueada no robots', () => {
  const cfg = JSON.parse(readFileSync(new URL('../src/data/cta-redirect.json', import.meta.url), 'utf8'));
  const redirects = readFileSync(join(DIST, '_redirects'), 'utf8');
  assert.ok(redirects.includes(`${cfg.path}  ${cfg.target}  302`), 'redirect com barra ausente');
  assert.ok(redirects.includes(`${cfg.path.replace(/\/$/, '')}  ${cfg.target}  302`), 'redirect sem barra ausente');
  assert.match(cfg.target, /^https:\/\//);
  assert.ok(!readFileSync(join(DIST, 'sitemap-0.xml'), 'utf8').includes(cfg.path), 'rota no sitemap');
  assert.ok(existsSync(join(DIST, cfg.path, 'index.html')) === false, 'rota não deve gerar página');
});
