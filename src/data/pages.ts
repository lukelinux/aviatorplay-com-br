/**
 * Registro das URLs aprovadas no SEO Cluster (aba URL Architecture) com os
 * metadados aprovados (abas Content Briefs / Bonus Metadata). Títulos, meta
 * descriptions, H1 e slugs são mantidos exatamente como aprovados.
 */
export type PageKind = 'home' | 'guide' | 'institutional';

export interface PageEntry {
  path: string;
  kind: PageKind;
  seoTitle: string;
  description: string;
  h1: string;
  /** Rótulo curto para navegação. */
  navLabel: string;
  primaryQuery: string;
  /** Rótulo do último item do breadcrumb (H1, conforme briefs). */
  breadcrumb?: string;
  image?: { src: string; alt: string; width: number; height: number };
}

export const PAGES = {
  home: {
    path: '/',
    kind: 'home',
    seoTitle: 'Aviator: o que é o jogo do aviãozinho',
    description:
      'Visão geral do jogo, seus riscos e situação no Brasil. Entenda a diferença entre o produto e os aplicativos de terceiros.',
    h1: 'O que é o Aviator?',
    navLabel: 'Início',
    primaryQuery: 'Aviator',
    image: { src: '/images/crash-game-curva.svg', alt: 'Ilustração conceitual de um crash game', width: 640, height: 400 },
  },
  comoFunciona: {
    path: '/como-funciona/',
    kind: 'guide',
    seoTitle: 'Como funciona o Aviator: regras e riscos',
    description:
      'Entenda a mecânica do multiplicador, o encerramento das rodadas e por que resultados anteriores não garantem ganhos.',
    h1: 'Como funciona o Aviator?',
    navLabel: 'Como funciona',
    primaryQuery: 'como funciona Aviator',
    breadcrumb: 'Como funciona o Aviator?',
    image: { src: '/images/fases-rodada.svg', alt: 'Fases conceituais de uma rodada de crash game', width: 960, height: 360 },
  },
  aplicativo: {
    path: '/aplicativo/',
    kind: 'guide',
    seoTitle: 'Aplicativo Aviator: identificação e segurança',
    description:
      'Saiba identificar aplicativos de terceiros, permissões suspeitas e riscos de APKs que usam o nome Aviator.',
    h1: 'Aplicativo Aviator: como identificar riscos',
    navLabel: 'Aplicativo',
    primaryQuery: 'aplicativo aviator',
    breadcrumb: 'Aplicativo Aviator: como identificar riscos',
    image: { src: '/images/ficha-aplicativo.svg', alt: 'Campos usados para identificar o publicador de um aplicativo', width: 720, height: 440 },
  },
  probabilidades: {
    path: '/probabilidades/',
    kind: 'guide',
    seoTitle: 'Probabilidades do Aviator: RTP e aleatoriedade',
    description:
      'Entenda RTP, variância e limites de previsões em jogos de azar, sem promessas de retorno financeiro.',
    h1: 'Probabilidades do Aviator',
    navLabel: 'Probabilidades',
    primaryQuery: 'probabilidades Aviator',
    breadcrumb: 'Probabilidades do Aviator',
    image: { src: '/images/variabilidade.svg', alt: 'Exemplo ilustrativo de variabilidade em resultados aleatórios', width: 960, height: 380 },
  },
  robos: {
    path: '/robos-e-sinais/',
    kind: 'guide',
    seoTitle: 'Robôs e sinais Aviator: riscos e falsas promessas',
    description:
      'Entenda por que sinais, robôs e preditores não comprovam capacidade de antecipar rodadas e como reconhecer fraudes.',
    h1: 'Robôs e sinais Aviator funcionam?',
    navLabel: 'Robôs e sinais',
    primaryQuery: 'robô aviator',
    breadcrumb: 'Robôs e sinais Aviator funcionam?',
    image: { src: '/images/sinais-alerta.svg', alt: 'Sinais de alerta em ofertas de preditores', width: 960, height: 360 },
  },
  seguranca: {
    path: '/seguranca/',
    kind: 'guide',
    seoTitle: 'Aviator é confiável? Segurança e legislação',
    description:
      'Confira os riscos de fraude, a situação regulatória brasileira e as fontes públicas sobre o jogo Aviator.',
    h1: 'Aviator é confiável?',
    navLabel: 'Segurança',
    primaryQuery: 'aviator é confiável',
    breadcrumb: 'Aviator é confiável?',
    image: { src: '/images/checagem-fontes.svg', alt: 'Elementos usados para conferir uma fonte regulatória', width: 720, height: 420 },
  },
  jogoResponsavel: {
    path: '/jogo-responsavel/',
    kind: 'guide',
    seoTitle: 'Jogo responsável: riscos e prevenção',
    description:
      'Conheça sinais de jogo problemático, medidas de proteção e orientações oficiais para buscar apoio.',
    h1: 'Jogo responsável e prevenção de danos',
    navLabel: 'Jogo responsável',
    primaryQuery: 'jogo responsável',
    breadcrumb: 'Jogo responsável e prevenção de danos',
    image: { src: '/images/conversa-apoio.svg', alt: 'Duas pessoas conversando sobre apoio e bem-estar', width: 720, height: 400 },
  },
  sobre: {
    path: '/sobre/',
    kind: 'institutional',
    seoTitle: 'Sobre o AviatorPlay | AviatorPlay',
    description: 'Conheça sobre o aviatorplay e as informações verificáveis do projeto AviatorPlay.',
    h1: 'Sobre o AviatorPlay',
    navLabel: 'Sobre o AviatorPlay',
    primaryQuery: 'Sobre o AviatorPlay',
    breadcrumb: 'Sobre o AviatorPlay',
  },
  autores: {
    path: '/autores/',
    kind: 'institutional',
    seoTitle: 'Autores do AviatorPlay | AviatorPlay',
    description: 'Conheça autores do aviatorplay e as informações verificáveis do projeto AviatorPlay.',
    h1: 'Autores do AviatorPlay',
    navLabel: 'Autores',
    primaryQuery: 'Autores do AviatorPlay',
    breadcrumb: 'Autores do AviatorPlay',
  },
  politicaEditorial: {
    path: '/politica-editorial/',
    kind: 'institutional',
    seoTitle: 'Política editorial | AviatorPlay',
    description: 'Conheça política editorial e as informações verificáveis do projeto AviatorPlay.',
    h1: 'Política editorial',
    navLabel: 'Política editorial',
    primaryQuery: 'Política editorial',
    breadcrumb: 'Política editorial',
  },
  contato: {
    path: '/contato/',
    kind: 'institutional',
    seoTitle: 'Contato | AviatorPlay',
    description: 'Conheça contato e as informações verificáveis do projeto AviatorPlay.',
    h1: 'Contato',
    navLabel: 'Contato',
    primaryQuery: 'Contato',
    breadcrumb: 'Contato',
  },
  privacidade: {
    path: '/privacidade/',
    kind: 'institutional',
    seoTitle: 'Política de privacidade | AviatorPlay',
    description: 'Conheça política de privacidade e as informações verificáveis do projeto AviatorPlay.',
    h1: 'Política de privacidade',
    navLabel: 'Política de privacidade',
    primaryQuery: 'Política de privacidade',
    breadcrumb: 'Política de privacidade',
  },
  termos: {
    path: '/termos-de-uso/',
    kind: 'institutional',
    seoTitle: 'Termos de uso | AviatorPlay',
    description: 'Conheça termos de uso e as informações verificáveis do projeto AviatorPlay.',
    h1: 'Termos de uso',
    navLabel: 'Termos de uso',
    primaryQuery: 'Termos de uso',
    breadcrumb: 'Termos de uso',
  },
} satisfies Record<string, PageEntry>;

export type PageKey = keyof typeof PAGES;

/** Ordem dos guias na home (aba Home and Hub Blocks). */
export const GUIDE_ORDER: PageKey[] = [
  'comoFunciona',
  'aplicativo',
  'probabilidades',
  'robos',
  'seguranca',
  'jogoResponsavel',
];

export const INSTITUTIONAL_ORDER: PageKey[] = [
  'sobre',
  'autores',
  'politicaEditorial',
  'contato',
  'privacidade',
  'termos',
];

/**
 * Resumo de cada card da home: pergunta do usuário, resposta direta aprovada
 * (aba Home and Hub Blocks) e âncora contextual (aba Internal Links).
 */
export const HUB_CARDS: Record<string, { title: string; question: string; answer: string; anchor: string; benefit: string }> = {
  comoFunciona: {
    title: 'Como funciona o Aviator',
    question: 'Como funciona o Aviator?',
    answer: 'O multiplicador pode encerrar a rodada antes de qualquer retorno.',
    anchor: 'como funciona Aviator',
    benefit: 'Rodada, multiplicador e encerramento explicados em linguagem neutra, com glossário.',
  },
  aplicativo: {
    title: 'Aplicativo Aviator',
    question: 'Aplicativo Aviator: como identificar riscos',
    answer: 'O nome Aviator em uma loja não comprova vínculo com a desenvolvedora.',
    anchor: 'aplicativo aviator',
    benefit: 'Ficha de verificação do publicador, permissões e riscos de APKs.',
  },
  probabilidades: {
    title: 'Probabilidades',
    question: 'Probabilidades do Aviator',
    answer: 'RTP é uma medida teórica de longo prazo, não uma previsão individual.',
    anchor: 'probabilidades Aviator',
    benefit: 'RTP, variância e valor esperado comparados em um quadro simples.',
  },
  robos: {
    title: 'Robôs e sinais',
    question: 'Robôs e sinais Aviator funcionam?',
    answer: 'Não há evidência apresentada de que robôs possam prever resultados.',
    anchor: 'robô aviator',
    benefit: 'Matriz de alegações, evidências exigidas e sinais de golpe.',
  },
  seguranca: {
    title: 'Segurança',
    question: 'Aviator é confiável?',
    answer: 'A segurança não pode ser inferida pelo nome do jogo ou pela presença em uma loja.',
    anchor: 'aviator é confiável',
    benefit: 'Linha do tempo das fontes oficiais e checklist contra fraudes.',
  },
  jogoResponsavel: {
    title: 'Jogo responsável',
    question: 'Jogo responsável e prevenção de danos',
    answer: 'Apostas podem causar danos financeiros e emocionais.',
    anchor: 'jogo responsável',
    benefit: 'Sinais de alerta, canais de apoio verificados e proteção financeira.',
  },
};
