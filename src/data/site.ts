/**
 * Configuração central do site.
 *
 * Os campos marcados como "pendente" representam requisitos de publicação ainda
 * não confirmados (publisher, contato, autoria). Enquanto forem `null`/`false`,
 * os componentes exibem a situação real em vez de inventar dados.
 */
export const SITE = {
  name: 'AviatorPlay',
  url: 'https://aviatorplay.com.br',
  locale: 'pt-BR',
  ogLocale: 'pt_BR',
  description:
    'Site editorial independente com informações sobre o Aviator, riscos, segurança e jogo responsável no Brasil.',
  /** Data real da versão atual do conteúdo (redação e consulta de fontes). */
  contentVersionDate: '2026-12-15',
  /** Data em que as fontes externas foram consultadas pela última vez. */
  sourcesCheckedDate: '2026-12-15',
  defaultOgImage: '/images/og-aviatorplay.png',
} as const;

/**
 * Identidade do publisher. Pendente: razão social/responsável, eventual CNPJ e
 * documentação de titularidade. Enquanto `confirmed` for false, nenhum schema
 * Organization é emitido e as páginas exibem a pendência.
 */
export const PUBLISHER = {
  confirmed: false,
  legalName: null as string | null,
  responsible: null as string | null,
} as const;

/**
 * Canal editorial monitorado. Pendente de definição e teste de envio/recebimento.
 * Quando confirmado, preencha `email` e o contato passa a ser exibido.
 */
export const CONTACT = {
  email: null as string | null,
} as const;

/**
 * Autores e revisores confirmados (consentimento, função e participação real).
 * Lista vazia = nenhuma autoria individual publicada.
 *
 * Magnho José é candidato editorial NÃO confirmado: não incluir aqui nem criar
 * /autores/magnho-jose/ antes de consentimento, credenciais e participação efetiva.
 */
export interface Author {
  slug: string;
  name: string;
  role: string;
  profileUrl: string;
  sameAs: string[];
}
export const AUTHORS: Author[] = [];

/** Produção: build no Cloudflare Pages a partir de `main`, ou build local. */
export function isProductionBuild(): boolean {
  const branch = process.env.CF_PAGES_BRANCH;
  if (process.env.SITE_ENV === 'preview') return false;
  if (branch === undefined) return true; // build local de validação
  return branch === 'main';
}
