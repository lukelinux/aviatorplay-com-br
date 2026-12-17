/**
 * Acrescenta ao dist/_redirects a rota do botão do CTA fixo.
 * O destino fica num único lugar: src/data/cta-redirect.json.
 * "sponsored": true liga o aviso "Publicidade · 18+" e rel="sponsored" no botão.
 */
import { readFileSync, appendFileSync } from 'node:fs';

const cfg = JSON.parse(readFileSync(new URL('../src/data/cta-redirect.json', import.meta.url), 'utf8'));
if (!/^\/[a-z0-9-]+(\/[a-z0-9-]+)*\/$/.test(cfg.path)) throw new Error(`cta-redirect: path inválido: ${cfg.path}`);
if (!/^https:\/\/[^\s]+$/.test(cfg.target)) throw new Error(`cta-redirect: target precisa ser https: ${cfg.target}`);

const noSlash = cfg.path.replace(/\/$/, '');
appendFileSync(
  new URL('../dist/_redirects', import.meta.url),
  `\n# Botão do CTA fixo (configurado em src/data/cta-redirect.json)\n${cfg.path}  ${cfg.target}  302\n${noSlash}  ${cfg.target}  302\n`,
);
console.log(`cta-redirect: ${cfg.path} -> ${cfg.target}`);
