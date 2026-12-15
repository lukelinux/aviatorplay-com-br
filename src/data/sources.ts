/**
 * Fontes externas verificadas. Cada entrada registra o órgão/entidade, o título
 * do documento, a data do documento (quando exibida pela fonte) e a data de
 * consulta. Só incluir fontes efetivamente consultadas.
 */
export interface Source {
  id: string;
  publisher: string;
  title: string;
  url: string;
  /** Data informada pela própria fonte (publicação/atualização), se houver. */
  documentDate?: string;
  checked: string;
}

const CHECKED = '15/12/2026';

export const SOURCES = {
  spaJogoResponsavel: {
    id: 'spa-jogo-responsavel',
    publisher: 'Ministério da Fazenda — Secretaria de Prêmios e Apostas (SPA)',
    title: 'Jogo Responsável — legislação e aviso sobre a MP nº 1.394/2026',
    url: 'https://www.gov.br/fazenda/pt-br/composicao/orgaos/secretaria-de-premios-e-apostas/jogo-responsavel/legislacao/jogo-responsavel',
    documentDate: 'publicada em 16/12/2024, atualizada em 03/12/2026',
    checked: CHECKED,
  },
  mp1394: {
    id: 'mp-1394-2026',
    publisher: 'Presidência da República — Planalto',
    title: 'Medida Provisória nº 1.394, de 25 de setembro de 2026',
    url: 'https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/mpv/mpv1394.htm',
    documentDate: '25/09/2026',
    checked: CHECKED,
  },
  mp1394Dou: {
    id: 'mp-1394-2026-dou',
    publisher: 'Imprensa Nacional — Diário Oficial da União',
    title: 'Medida Provisória nº 1.394, de 25 de setembro de 2026 (DOU)',
    url: 'https://www.in.gov.br/web/dou/-/medida-provisoria-n-1.394-de-25-de-setembro-de-2026-734808521',
    documentDate: '25/09/2026',
    checked: CHECKED,
  },
  lei14790: {
    id: 'lei-14790-2023',
    publisher: 'Presidência da República — Planalto',
    title: 'Lei nº 14.790, de 29 de dezembro de 2023 (texto compilado)',
    url: 'https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14790.htm',
    documentDate: '29/12/2023, com alterações posteriores',
    checked: CHECKED,
  },
  senacon: {
    id: 'mjsp-senacon-aviator',
    publisher: 'Ministério da Justiça e Segurança Pública — Senacon',
    title: 'Desenvolvedora do jogo Aviator é alvo de averiguação preliminar por oferta em plataformas ilegais',
    url: 'https://www.gov.br/mj/pt-br/assuntos/noticias/desenvolvedora-do-jogo-aviator-e-alvo-de-averiguacao-preliminar-por-oferta-em-plataformas-ilegais',
    documentDate: 'publicada em 14/07/2026, atualizada em 26/10/2026',
    checked: CHECKED,
  },
  playProtect: {
    id: 'google-play-protect',
    publisher: 'Google — Ajuda do Google Play',
    title: 'Como usar o Google Play Protect para manter a privacidade dos seus dados e a segurança dos seus apps',
    url: 'https://support.google.com/googleplay/answer/2812853?hl=pt-BR',
    checked: CHECKED,
  },
  androidPermissions: {
    id: 'android-permissoes',
    publisher: 'Google — Ajuda do Android',
    title: 'Mudar permissões do app no smartphone Android',
    url: 'https://support.google.com/android/answer/9431959?hl=pt-BR',
    checked: CHECKED,
  },
  caps: {
    id: 'ms-caps',
    publisher: 'Ministério da Saúde',
    title: 'Centros de Atenção Psicossocial (CAPS)',
    url: 'https://www.gov.br/saude/pt-br/composicao/saes/desmad/raps/caps',
    checked: CHECKED,
  },
  cvv: {
    id: 'cvv',
    publisher: 'CVV — Centro de Valorização da Vida',
    title: 'Apoio emocional gratuito pelo telefone 188, chat e e-mail',
    url: 'https://cvv.org.br/',
    checked: CHECKED,
  },
  consumidorGov: {
    id: 'consumidor-gov',
    publisher: 'Governo Federal — Senacon',
    title: 'Consumidor.gov.br',
    url: 'https://www.consumidor.gov.br/',
    checked: CHECKED,
  },
  lgpd: {
    id: 'lgpd',
    publisher: 'Presidência da República — Planalto',
    title: 'Lei nº 13.709, de 14 de agosto de 2018 (LGPD)',
    url: 'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm',
    documentDate: '14/08/2018, com alterações posteriores',
    checked: CHECKED,
  },
  anpd: {
    id: 'anpd',
    publisher: 'Agência Nacional de Proteção de Dados (ANPD)',
    title: 'Portal da ANPD',
    url: 'https://www.gov.br/anpd/pt-br',
    checked: CHECKED,
  },
} satisfies Record<string, Source>;
