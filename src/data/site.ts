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
    'O AviatorPlay apresenta os jogos crash, como o Aviator: regras, probabilidades, segurança e jogo responsável no Brasil.',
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
 * Autores publicados. Biografia e vínculos fornecidos pelo responsável pelo site
 * em 16/12/2026; não acrescentar cargos, prêmios ou formações sem nova informação.
 */
export interface Author {
  slug: string;
  name: string;
  /** Nome completo/civil, quando diferente do nome de assinatura. */
  fullName?: string;
  role: string;
  /** Cargo em uma linha, usado no perfil e no schema (jobTitle). */
  jobTitle: string;
  profileUrl: string;
  /** Parágrafos da biografia. */
  bio: string[];
  /** Cargos e atuação, também declarados como vínculos com o setor. */
  positions: string[];
  awards: string[];
  /** Organizações às quais a pessoa é vinculada (schema affiliation). */
  affiliations: string[];
  sameAs: string[];
  /** Foto autorizada pela pessoa (WebP quadrado, ex.: 480x480). */
  photo?: { src: string; width: number; height: number };
}
export const AUTHORS: Author[] = [
  {
    slug: 'magnho-jose',
    name: 'Magnho José',
    fullName: 'Magno José Santos de Souza',
    role: 'Autor e revisor',
    jobTitle: 'Jornalista especializado em loterias, apostas e jogos legalizados',
    profileUrl: '/autores/magnho-jose/',
    bio: [
      'Magnho José é jornalista e acompanha o mercado brasileiro de loterias, apostas e jogos há quase três décadas. Desde o fim dos anos 1990 está à frente do BNLData, veículo especializado em notícias, resultados e análises do setor.',
      'Preside o Instituto Brasileiro Jogo Legal (IJL), entidade dedicada ao debate técnico, econômico e regulatório sobre jogos e apostas no país. Conversa com frequência com parlamentares, órgãos de governo e imprensa sobre regulamentação, arrecadação, combate ao mercado ilegal e jogo responsável.',
      'Foi professor da pós-graduação em Comunicação Empresarial da Universidade Candido Mendes (UCAM-RJ), consultor técnico da Associação Brasileira de Loterias Estaduais (ABLE) e participou de debates legislativos sobre o marco regulatório do setor.',
    ],
    positions: [
      'Editor do BNLData desde o fim da década de 1990.',
      'Presidente do Instituto Brasileiro Jogo Legal (IJL).',
      'Ex-professor da pós-graduação em Comunicação Empresarial da Universidade Candido Mendes (UCAM-RJ).',
      'Ex-consultor técnico da Associação Brasileira de Loterias Estaduais (ABLE).',
    ],
    awards: ['ICE Landmark Award, da Clarion Gaming, em 2025, pela trajetória no setor.'],
    affiliations: ['BNLData', 'Instituto Brasileiro Jogo Legal (IJL)'],
    sameAs: [],
  },
];

/** Produção: build no Cloudflare Pages a partir de `main`, ou build local. */
export function isProductionBuild(): boolean {
  const branch = process.env.CF_PAGES_BRANCH;
  if (process.env.SITE_ENV === 'preview') return false;
  if (branch === undefined) return true; // build local de validação
  return branch === 'main';
}
