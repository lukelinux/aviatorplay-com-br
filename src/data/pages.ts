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
    seoTitle: 'Aviator: o jogo do aviãozinho original da Spribe',
    description:
      'Aviator, o jogo do aviãozinho original da Spribe e a indicação do momento do AviatorPlay: multiplicador sem limite fixo, RTP de 97% e como a rodada funciona.',
    h1: 'O que é o Aviator?',
    navLabel: 'Início',
    primaryQuery: 'Aviator',
    image: { src: '/images/crash-game-curva-do-multiplicador.webp', alt: 'Curva do multiplicador de um crash game subindo até o avião sair da tela', width: 640, height: 400 },
  },
  comoFunciona: {
    path: '/como-funciona/',
    kind: 'guide',
    seoTitle: 'Como funciona o Aviator? Rodada e multiplicador explicados',
    description:
      'Veja passo a passo como uma rodada do Aviator começa, sobe e termina, o que o multiplicador significa e por que nenhum histórico prevê a próxima.',
    h1: 'Como funciona o Aviator?',
    navLabel: 'Como funciona',
    primaryQuery: 'como funciona Aviator',
    breadcrumb: 'Como funciona o Aviator?',
    image: { src: '/images/aviator-fases-da-rodada.webp', alt: 'As três fases de uma rodada do Aviator: início, subida do multiplicador e encerramento', width: 960, height: 360 },
  },
  aplicativo: {
    path: '/aplicativo/',
    kind: 'guide',
    seoTitle: 'Aplicativo Aviator: como saber se o app é falso',
    description:
      'Antes de instalar qualquer app ou APK do Aviator, confira publicador, pacote e permissões. Checklist gratuito para identificar aplicativos falsos.',
    h1: 'Aplicativo Aviator: como identificar riscos',
    navLabel: 'Aplicativo',
    primaryQuery: 'aplicativo aviator',
    breadcrumb: 'Aplicativo Aviator: como identificar riscos',
    image: { src: '/images/aplicativo-aviator-ficha-de-verificacao.webp', alt: 'Ficha para verificar um aplicativo Aviator: publicador, pacote, domínio e permissões', width: 720, height: 440 },
  },
  probabilidades: {
    path: '/probabilidades/',
    kind: 'guide',
    seoTitle: 'Probabilidades do Aviator: RTP e por que não dá para prever',
    description:
      'RTP, variância e valor esperado explicados com exemplos simples. Descubra por que sequências não se repetem e por que o Aviator não vira renda.',
    h1: 'Probabilidades do Aviator',
    navLabel: 'Probabilidades',
    primaryQuery: 'probabilidades Aviator',
    breadcrumb: 'Probabilidades do Aviator',
    image: { src: '/images/probabilidades-aviator-variancia-resultados.webp', alt: 'Gráfico de variância: resultados aleatórios espalhados e a média que só se estabiliza no longo prazo', width: 960, height: 380 },
  },
  robos: {
    path: '/robos-e-sinais/',
    kind: 'guide',
    seoTitle: 'Robô Aviator funciona? A verdade sobre sinais e preditores',
    description:
      'Robôs, sinais e preditores do Aviator prometem acertos, mas não mostram provas. Saiba o que eles teriam de comprovar e como reconhecer o golpe.',
    h1: 'Robôs e sinais Aviator funcionam?',
    navLabel: 'Robôs e sinais',
    primaryQuery: 'robô aviator',
    breadcrumb: 'Robôs e sinais Aviator funcionam?',
    image: { src: '/images/robo-aviator-sinais-de-golpe.webp', alt: 'Três sinais de golpe em robôs e sinais do Aviator: promessa de acerto, pressa e pedido de dados', width: 960, height: 360 },
  },
  seguranca: {
    path: '/seguranca/',
    kind: 'guide',
    seoTitle: 'Aviator é confiável? O que diz a lei no Brasil em 2026',
    description:
      'O Aviator é seguro ou legal no Brasil? Veja os prazos da MP 1.394/2026, a apuração da Senacon sobre a Spribe e um checklist contra fraudes.',
    h1: 'Aviator é confiável?',
    navLabel: 'Segurança',
    primaryQuery: 'aviator é confiável',
    breadcrumb: 'Aviator é confiável?',
    image: { src: '/images/aviator-confiavel-fontes-oficiais.webp', alt: 'Checagem de fontes oficiais para saber se o Aviator é confiável no Brasil', width: 720, height: 420 },
  },
  jogoResponsavel: {
    path: '/jogo-responsavel/',
    kind: 'guide',
    seoTitle: 'Jogo responsável: sinais de alerta e onde pedir ajuda',
    description:
      'Perdeu o controle do tempo ou do dinheiro no jogo? Veja os sinais de alerta, canais gratuitos como o CVV (188) e como proteger seu orçamento.',
    h1: 'Jogo responsável e prevenção de danos',
    navLabel: 'Jogo responsável',
    primaryQuery: 'jogo responsável',
    breadcrumb: 'Jogo responsável e prevenção de danos',
    image: { src: '/images/jogo-responsavel-conversa-de-apoio.webp', alt: 'Duas pessoas conversando sobre jogo responsável e pedido de ajuda', width: 720, height: 400 },
  },
  jogosCrash: {
    path: '/jogos-crash/',
    kind: 'guide',
    seoTitle: 'Jogos crash: Aviator, JetX, Spaceman e outros explicados',
    description:
      'Conheça os principais jogos crash, como Aviator, JetX, Spaceman e Aviatrix: quem desenvolve, RTP informado, multiplicador máximo e o que muda entre eles.',
    h1: 'Jogos crash: como funcionam e quais são os principais',
    navLabel: 'Jogos crash',
    primaryQuery: 'jogos crash',
    breadcrumb: 'Jogos crash',
    image: { src: '/images/jogos-crash-aviao-foguete-linha.webp', alt: 'Três crash games com temas diferentes, avião, foguete e linha, todos com a mesma curva de multiplicador', width: 960, height: 380 },
  },
  sobre: {
    path: '/sobre/',
    kind: 'institutional',
    seoTitle: 'Sobre o AviatorPlay: jogos crash explicados sem promessas',
    description:
      'Conheça o AviatorPlay: guias sobre o Aviator e outros jogos crash com fontes oficiais, sem afiliados, sem bônus e sem promessas de ganho.',
    h1: 'Sobre o AviatorPlay',
    navLabel: 'Sobre o AviatorPlay',
    primaryQuery: 'Sobre o AviatorPlay',
    breadcrumb: 'Sobre o AviatorPlay',
  },
  autores: {
    path: '/autores/',
    kind: 'institutional',
    seoTitle: 'Autores do AviatorPlay: quem escreve e revisa os guias',
    description:
      'Saiba quem assina os guias do AviatorPlay, que critérios usamos para publicar autores e revisores e como cada especialidade é conferida.',
    h1: 'Autores do AviatorPlay',
    navLabel: 'Autores',
    primaryQuery: 'Autores do AviatorPlay',
    breadcrumb: 'Autores do AviatorPlay',
  },
  politicaEditorial: {
    path: '/politica-editorial/',
    kind: 'institutional',
    seoTitle: 'Política editorial do AviatorPlay: fontes e correções',
    description:
      'Como o AviatorPlay escolhe fontes, revisa os guias, atualiza as páginas e corrige erros. Sem patrocínio, sem afiliados e com datas de consulta.',
    h1: 'Política editorial',
    navLabel: 'Política editorial',
    primaryQuery: 'Política editorial',
    breadcrumb: 'Política editorial',
  },
  contato: {
    path: '/contato/',
    kind: 'institutional',
    seoTitle: 'Contato do AviatorPlay: dúvidas e pedidos de correção',
    description:
      'Fale com o AviatorPlay pelo formulário: dúvidas sobre os guias, pedidos de correção e privacidade. Veja o que enviar e o que não atendemos.',
    h1: 'Contato',
    navLabel: 'Contato',
    primaryQuery: 'Contato',
    breadcrumb: 'Contato',
  },
  privacidade: {
    path: '/privacidade/',
    kind: 'institutional',
    seoTitle: 'Política de privacidade do AviatorPlay: sem cookies',
    description:
      'O AviatorPlay não usa cookies nem anúncios. Veja que dados o formulário de contato e o provedor tratam, por quanto tempo e seus direitos pela LGPD.',
    h1: 'Política de privacidade',
    navLabel: 'Política de privacidade',
    primaryQuery: 'Política de privacidade',
    breadcrumb: 'Política de privacidade',
  },
  termos: {
    path: '/termos-de-uso/',
    kind: 'institutional',
    seoTitle: 'Termos de uso do AviatorPlay: regras para usar o conteúdo',
    description:
      'Veja como você pode ler, citar e compartilhar os guias do AviatorPlay, o que não é permitido e como tratamos links e informações de terceiros.',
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
    benefit: 'As três fases da rodada, o papel do multiplicador e um glossário rápido.',
  },
  aplicativo: {
    title: 'Aplicativo Aviator',
    question: 'Aplicativo Aviator: como identificar riscos',
    answer: 'O nome Aviator em uma loja não comprova vínculo com a desenvolvedora.',
    anchor: 'aplicativo aviator',
    benefit: 'Como conferir publicador, pacote e permissões antes de instalar qualquer app.',
  },
  probabilidades: {
    title: 'Probabilidades',
    question: 'Probabilidades do Aviator',
    answer: 'RTP é uma medida teórica de longo prazo, não uma previsão individual.',
    anchor: 'probabilidades Aviator',
    benefit: 'RTP, variância e valor esperado com exemplos de moeda fáceis de acompanhar.',
  },
  robos: {
    title: 'Robôs e sinais',
    question: 'Robôs e sinais Aviator funcionam?',
    answer: 'Não há evidência apresentada de que robôs possam prever resultados.',
    anchor: 'robô aviator',
    benefit: 'O que cada promessa precisaria provar e os sinais mais comuns de golpe.',
  },
  seguranca: {
    title: 'Segurança',
    question: 'Aviator é confiável?',
    answer: 'A segurança não pode ser inferida pelo nome do jogo ou pela presença em uma loja.',
    anchor: 'aviator é confiável',
    benefit: 'Os prazos da MP nº 1.394/2026, a apuração da Senacon e um checklist contra fraudes.',
  },
  jogoResponsavel: {
    title: 'Jogo responsável',
    question: 'Jogo responsável e prevenção de danos',
    answer: 'Apostas podem causar danos financeiros e emocionais.',
    anchor: 'jogo responsável',
    benefit: 'Sinais de alerta, canais de apoio gratuitos e cuidados com o orçamento.',
  },
};
