/**
 * Jogos crash com página própria em /jogos-crash/<slug>/.
 * Regra: todo dado factual (desenvolvedora, RTP, multiplicador máximo) precisa
 * de fonte primária em `sources`. Sem fonte, o campo fica null e a página diz
 * que o dado não foi confirmado.
 */
import type { Source } from './sources';
import { gameEntity, type JsonLd } from '../utils/seo';

export interface CrashGame {
  slug: string;
  name: string;
  /** Desenvolvedora (marca), conforme fonte primária; null se não confirmada. */
  provider: string | null;
  providerUrl?: string;
  /** Tema visual em poucas palavras (ex.: "astronauta no espaço"); null se não confirmado. */
  theme: string | null;
  releaseYear?: string;
  /** RTP teórico informado pela desenvolvedora (ex.: "97%"). */
  rtp: string | null;
  /** Multiplicador ou ganho máximo informado pela desenvolvedora. */
  maxWin: string | null;
  seoTitle: string;
  description: string;
  /** Resumo para o card do hub e a resposta direta da página. */
  summary: string;
  /** Parágrafos sobre como funciona a rodada (texto próprio, parafraseado). */
  mechanics: string[];
  /** Recursos que diferenciam o jogo. */
  features: string[];
  /** Diferenças em relação ao Aviator. */
  vsAviator: string[];
  image: { src: string; alt: string; width: number; height: number };
  /** Logotipo oficial, cedido pela desenvolvedora (640x360). */
  logo?: { src: string; alt: string };
  /** Pontos que não conseguimos confirmar em fonte oficial (jogos sem ficha pública). */
  unverified?: string[];
  sources: Source[];
}

const CHECKED = '16/12/2026';

const SRC = {
  jetx: { id: 'smartsoft-jetx', publisher: 'SmartSoft Gaming', title: 'JetX, página oficial do jogo', url: 'https://www.smartsoftgaming.com/games/jetx', checked: CHECKED },
  spaceman: { id: 'pragmatic-spaceman', publisher: 'Pragmatic Play', title: 'Spaceman, página oficial do jogo', url: 'https://www.pragmaticplay.com/en/games/spaceman/', checked: CHECKED },
  spacemanLaunch: { id: 'intergame-spaceman', publisher: 'InterGame (comunicado da Pragmatic Play)', title: 'Pragmatic Play blasts off with Spaceman', url: 'https://www.intergameonline.com/igaming/news/pragmatic-play-blasts-off-with-spaceman', documentDate: '24/03/2022', checked: CHECKED },
  aviatrix: { id: 'aviatrix-oficial', publisher: 'Aviatrix', title: 'Aviatrix, site oficial do jogo', url: 'https://aviatrix.bet/', checked: CHECKED },
  aviatrixHow: { id: 'aviatrix-como-jogar', publisher: 'Aviatrix', title: 'How to play on crash game Aviatrix', url: 'https://aviatrix.bet/how-to-play-on-crash-game-aviatrix', checked: CHECKED },
  mriya: { id: 'netgame-mriya', publisher: 'NetGame Entertainment', title: 'Mriya, ficha oficial do jogo', url: 'https://netgamenv.com/games/game?id=526', documentDate: 'lançamento em 20/05/2023', checked: CHECKED },
  spacexy: { id: 'bgaming-space-xy', publisher: 'BGaming', title: 'Space XY, página oficial do jogo', url: 'https://bgaming.com/games/space-xy', documentDate: 'lançamento em 13/01/2022', checked: CHECKED },
} satisfies Record<string, Source>;

/** Aviator (Spribe): usado na comparação. Página própria é a home. */
export const AVIATOR_SOURCE: Source = { id: 'spribe-aviator', publisher: 'Spribe', title: 'Aviator, página oficial do jogo', url: 'https://spribe.co/games/aviator', checked: CHECKED };
export const AVIATOR_FACTS = { name: 'Aviator', provider: 'Spribe', theme: 'avião vermelho', rtp: '97%', maxWin: 'Sem limite fixo, segundo a Spribe' };
export const AVIATOR_LOGO = { src: '/images/logo-aviator-spribe.webp', alt: 'Logotipo do Aviator, crash game da Spribe, com o avião vermelho' };

export const CRASH_GAMES: CrashGame[] = [
  {
    slug: 'jetx',
    name: 'JetX',
    provider: 'SmartSoft Gaming',
    providerUrl: 'https://www.smartsoftgaming.com/',
    theme: 'jato em voo',
    rtp: null,
    maxWin: null,
    seoTitle: 'JetX: como funciona o jogo do jatinho da SmartSoft',
    description:
      'Entenda o JetX, crash game da SmartSoft Gaming: como funciona a rodada, até quatro apostas ao mesmo tempo, saída automática e o que muda em relação ao Aviator.',
    summary: 'O JetX é o crash game da SmartSoft Gaming em que um jato decola e o multiplicador sobe até ele explodir.',
    mechanics: [
      'A rodada começa com o jato na pista. Quando ele decola, o multiplicador passa a subir, e a qualquer momento o jato pode explodir. Quem sacou antes da explosão recebe o valor apostado multiplicado pelo número da hora do saque. Quem ficou até o fim perde a aposta.',
      'A versão atual permite fazer até quatro apostas na mesma rodada, cada uma com seu próprio saque. Também dá para configurar jogo automático e saque automático num multiplicador escolhido antes da rodada.',
    ],
    features: [
      'Até quatro apostas simultâneas na mesma rodada, segundo a página oficial.',
      'Saque automático num multiplicador definido antes da decolagem.',
      'Jogo automático com regras configuráveis.',
      'Ferramentas de jackpot que o operador pode ativar, como MegaDrop.',
    ],
    vsAviator: [
      'A página oficial do JetX fala em até quatro apostas simultâneas na mesma rodada.',
      'O visual é de um jato que explode, enquanto no Aviator o avião simplesmente sai voando.',
      'A SmartSoft não publica RTP nem multiplicador máximo na página oficial do jogo; a Spribe informa RTP de 97% para o Aviator.',
    ],
    image: { src: '/images/jetx-jogo-crash-jato-multiplicador.webp', alt: 'Ilustração de um jato subindo sobre a curva do multiplicador, no estilo do crash game JetX', width: 960, height: 540 },
    logo: { src: '/images/logo-jetx-smartsoft-gaming.webp', alt: 'Logotipo do JetX, crash game da SmartSoft Gaming' },
    sources: [SRC.jetx],
  },
  {
    slug: 'spaceman',
    name: 'Spaceman',
    provider: 'Pragmatic Play',
    providerUrl: 'https://www.pragmaticplay.com/',
    theme: 'astronauta no espaço',
    releaseYear: '2022',
    rtp: '95%',
    maxWin: '5.000x',
    seoTitle: 'Spaceman: como funciona o jogo do astronauta e qual o RTP',
    description:
      'Veja como funciona o Spaceman, da Pragmatic Play: o voo do astronauta, o saque de 50%, RTP de 95% informado pela desenvolvedora e as diferenças para o Aviator.',
    summary: 'O Spaceman é o crash game da Pragmatic Play em que um astronauta voa pelo espaço enquanto o multiplicador sobe.',
    mechanics: [
      'O jogador faz a aposta antes do início. Na rodada, o astronauta sobe por uma curva cada vez mais inclinada, passando por planetas, e o multiplicador cresce junto. Se ele parar antes do saque, a aposta é perdida.',
      'O recurso que mais diferencia o Spaceman é o saque de 50%: o jogador garante o valor sobre metade da aposta e deixa a outra metade seguindo no voo. Isso reduz a perda possível naquela rodada, mas não muda a aleatoriedade do ponto de parada.',
    ],
    features: [
      'Saque de 50%, que fecha metade da aposta e mantém a outra metade em jogo.',
      'Saque automático e saque automático de 50% em multiplicadores escolhidos.',
      'Estatísticas, ranking, chat e histórico de apostas na tela do jogo.',
      'Multiplicador máximo de 5.000x, segundo o comunicado de lançamento.',
    ],
    vsAviator: [
      'No Aviator, a forma de dividir o risco é fazer duas apostas separadas; no Spaceman existe o saque de 50% numa aposta só.',
      'O tema é um astronauta no espaço, não um avião.',
      'A página oficial informa RTP de 95%, abaixo dos 97% que a Spribe informa para o Aviator.',
    ],
    image: { src: '/images/spaceman-jogo-crash-astronauta.webp', alt: 'Ilustração de um astronauta voando entre planetas sobre a curva do multiplicador, no estilo do crash game Spaceman', width: 960, height: 540 },
    logo: { src: '/images/logo-spaceman-pragmatic-play.webp', alt: 'Logotipo do Spaceman, crash game da Pragmatic Play, com o astronauta do jogo' },
    sources: [SRC.spaceman, SRC.spacemanLaunch],
  },
  {
    slug: 'aviatrix',
    name: 'Aviatrix',
    provider: 'Aviatrix',
    providerUrl: 'https://aviatrix.bet/',
    theme: 'avião personalizável',
    rtp: null,
    maxWin: null,
    seoTitle: 'Aviatrix: como funciona o crash game de avião personalizável',
    description:
      'Conheça o Aviatrix, crash game em que cada jogador tem o próprio avião: como funciona a rodada, o pouso no momento certo e o que muda em relação ao Aviator.',
    summary: 'O Aviatrix é um crash game de avião em que cada jogador pilota um avião próprio, com cor e nome personalizados.',
    mechanics: [
      'A ideia é parecida com a do Aviator: o jogador aposta, o avião decola e o multiplicador começa em 1,01x e sobe. Para receber, é preciso “pousar”, ou seja, sacar antes do fim do voo. Se o voo termina antes, a aposta é perdida.',
      'A diferença está no avião. No Aviatrix cada jogador tem uma aeronave própria, que pode ganhar cor, nome e aparências novas. Isso muda o visual, não a chance de cada rodada.',
    ],
    features: [
      'Avião próprio para cada jogador, com cor, nome e aparências personalizáveis.',
      'Torneios e eventos de temporada, segundo o site oficial.',
      'Mecânica descrita pela desenvolvedora como provably fair, sem detalhes técnicos publicados na página.',
    ],
    vsAviator: [
      'No Aviator o avião é o mesmo para todos; no Aviatrix cada jogador tem o seu.',
      'O site oficial do Aviatrix não publica RTP nem multiplicador máximo, então não informamos esses números.',
      'Os dois têm tema de aviação, mas são de desenvolvedoras diferentes e não têm relação entre si.',
    ],
    image: { src: '/images/aviatrix-jogo-crash-aviao-personalizado.webp', alt: 'Ilustração de aviões de cores diferentes decolando sobre a curva do multiplicador, no estilo do crash game Aviatrix', width: 960, height: 540 },
    logo: { src: '/images/logo-aviatrix.webp', alt: 'Logotipo do Aviatrix com os aviões personalizáveis do jogo' },
    sources: [SRC.aviatrix, SRC.aviatrixHow],
  },
  {
    slug: 'space-xy',
    name: 'Space XY',
    provider: 'BGaming',
    providerUrl: 'https://bgaming.com/',
    theme: 'foguete num gráfico',
    releaseYear: '2022',
    rtp: '97%',
    maxWin: '10.000x',
    seoTitle: 'Space XY: como funciona o jogo do foguete da BGaming',
    description:
      'Entenda o Space XY, crash game da BGaming: o foguete no gráfico de eixos X e Y, RTP de 97% e ganho máximo de 10.000x informados e as diferenças para o Aviator.',
    summary: 'O Space XY é o crash game da BGaming em que um foguete percorre um gráfico de tempo e multiplicador até explodir.',
    mechanics: [
      'A tela é um gráfico: o eixo horizontal mostra o tempo e o vertical mostra o multiplicador. O foguete sobe pela curva e pode explodir a qualquer momento. Quem saca antes recebe a aposta multiplicada; quem fica perde.',
      'Dá para fazer mais de uma aposta na mesma rodada e definir saque automático num multiplicador escolhido. Foi o primeiro crash game multijogador da BGaming, lançado em janeiro de 2022.',
    ],
    features: [
      'Gráfico com eixos de tempo (X) e multiplicador (Y), que dá nome ao jogo.',
      'Várias apostas na mesma rodada e saque automático.',
      'RTP de 97% e ganho máximo de 10.000x, segundo a página oficial.',
      'Gerador de números aleatórios certificado por laboratórios de teste, segundo a BGaming.',
    ],
    vsAviator: [
      'O visual é um gráfico com foguete, mais técnico que o avião do Aviator.',
      'O RTP informado é o mesmo do Aviator, 97%.',
      'A BGaming informa ganho máximo de 10.000x e limite de €250.000 por aposta vencedora.',
    ],
    image: { src: '/images/space-xy-jogo-crash-foguete-grafico.webp', alt: 'Ilustração de um foguete subindo num gráfico com eixos X e Y, no estilo do crash game Space XY', width: 960, height: 540 },
    logo: { src: '/images/logo-space-xy-bgaming.webp', alt: 'Logotipo do Space XY, crash game da BGaming, com o foguete do jogo' },
    sources: [SRC.spacexy],
  },
  {
    slug: 'mriya',
    name: 'Mriya',
    provider: 'NetGame Entertainment',
    providerUrl: 'https://netgamenv.com/',
    theme: 'avião cargueiro gigante',
    releaseYear: '2023',
    rtp: '96,10%',
    maxWin: '1.000x',
    seoTitle: 'Mriya: como funciona o jogo crash do avião cargueiro',
    description:
      'Veja como funciona o Mriya, crash game da NetGame com tema do avião cargueiro gigante: rodada, RTP de 96,10%, ganho máximo de 1.000x e diferenças para o Aviator.',
    summary: 'O Mriya é o crash game da NetGame Entertainment inspirado no avião cargueiro ucraniano de mesmo nome.',
    mechanics: [
      'O jogador faz a aposta antes da decolagem. O avião cargueiro sobe pelo céu azul e o multiplicador cresce junto. É preciso escolher o momento de sacar antes do fim do voo; se o voo termina antes, a aposta é perdida.',
      'A NetGame classifica o Mriya como jogo rápido, com rodadas curtas. O ganho máximo informado é de 1.000 vezes a aposta, um teto menor que o de outros crash games.',
    ],
    features: [
      'Tema do avião cargueiro Mriya, com céu azul e ambientação ucraniana.',
      'RTP de 96,10%, segundo a ficha da desenvolvedora, que indica ter outras versões de RTP.',
      'Ganho máximo de 1.000x a aposta.',
      'Lançado em maio de 2023.',
    ],
    vsAviator: [
      'O RTP informado, 96,10%, é um pouco menor que os 97% que a Spribe informa para o Aviator.',
      'O Mriya tem ganho máximo de 1.000x; a Spribe não informa um limite fixo para o Aviator.',
      'O avião é um cargueiro gigante, não o aviãozinho vermelho do Aviator.',
    ],
    image: { src: '/images/mriya-jogo-crash-aviao-cargueiro.webp', alt: 'Ilustração de um avião cargueiro gigante subindo no céu azul sobre a curva do multiplicador, no estilo do crash game Mriya', width: 960, height: 540 },
    logo: { src: '/images/logo-mriya-netgame.webp', alt: 'Logotipo do Mriya, crash game da NetGame, com o avião cargueiro' },
    sources: [SRC.mriya],
  },
  {
    slug: 'lucky-jet',
    name: 'Lucky Jet',
    provider: null,
    theme: null,
    rtp: null,
    maxWin: null,
    seoTitle: 'Lucky Jet: como funciona e o que não é confirmado no jogo',
    description:
      'Entenda o Lucky Jet: como funciona a rodada, por que RTP e ganho máximo não têm fonte oficial e o cuidado com sinais e robôs vendidos para esse jogo crash.',
    summary: 'O Lucky Jet é um jogo crash conhecido no Brasil que não tem ficha oficial publicada por uma desenvolvedora.',
    mechanics: [
      'A lógica é a dos crash games em geral: a aposta é feita antes da rodada, o multiplicador sobe e, num ponto imprevisível, a rodada termina. Quem saiu antes recebe o valor multiplicado; quem ficou perde o que apostou.',
      'No Brasil, o nome Lucky Jet aparece com frequência em anúncios de sinais, robôs e grupos que dizem acertar a próxima rodada. Sem ficha oficial nem auditoria pública do jogo, essas promessas são ainda mais difíceis de checar do que as feitas para o Aviator.',
    ],
    features: [],
    unverified: [
      'Quem desenvolve: sites de terceiros atribuem o jogo a um estúdio ligado a uma casa de apostas, que não mantém site oficial próprio.',
      'RTP: os valores citados por terceiros, perto de 97%, não aparecem em nenhuma fonte oficial.',
      'Ganho máximo: sites diferentes falam em 500x, 1.000x e mais de 5.000x.',
      'Data de lançamento: não há data oficial publicada.',
    ],
    vsAviator: [
      'O Aviator tem página oficial da Spribe com RTP de 97%; o Lucky Jet não tem ficha equivalente.',
      'Sem números oficiais, não dá para comparar RTP nem ganho máximo dos dois jogos.',
      'A mecânica básica é a mesma: multiplicador subindo e parada aleatória.',
    ],
    image: { src: '/images/lucky-jet-jogo-crash-ilustracao.webp', alt: 'Ilustração de um rastro de jato subindo sobre a curva do multiplicador, inspirada no nome do jogo crash Lucky Jet', width: 960, height: 540 },
    sources: [],
  },
  {
    slug: 'speed-and-cash',
    name: 'Speed & Cash',
    provider: null,
    theme: null,
    rtp: null,
    maxWin: null,
    seoTitle: 'Speed & Cash: como funciona o jogo crash e o que conferir',
    description:
      'Veja como funciona o Speed & Cash, também escrito Speed-n-Cash: a lógica da rodada, o que não tem confirmação oficial e as diferenças para o Aviator.',
    summary: 'O Speed & Cash, também escrito Speed-n-Cash, é um jogo crash sem ficha oficial publicada por uma desenvolvedora.',
    mechanics: [
      'Como em todo crash game, a aposta é feita antes da rodada, o multiplicador sobe e a rodada termina num ponto imprevisível. Para receber, é preciso sair antes do fim; quem fica perde a aposta.',
      'Alguns sites descrevem uma corrida com mais de um carro e apostas separadas para cada um. Não encontramos regra oficial que confirme esse formato, então trate essa descrição como não verificada até ver as regras dentro do próprio jogo.',
    ],
    features: [],
    unverified: [
      'Quem desenvolve: não há site oficial de desenvolvedora nem comunicado de lançamento.',
      'Formato da rodada com mais de um carro: citado por terceiros, sem regra oficial publicada.',
      'RTP e ganho máximo: não aparecem em fonte oficial.',
      'Data de lançamento: só aparece em catálogos de terceiros.',
    ],
    vsAviator: [
      'O Aviator tem regras e RTP publicados pela Spribe; o Speed & Cash não tem ficha pública equivalente.',
      'O tema muda de avião para velocidade, mas a parada continua aleatória.',
      'Sem dados oficiais, qualquer comparação de RTP ou ganho máximo seria chute.',
    ],
    image: { src: '/images/speed-and-cash-jogo-crash-ilustracao.webp', alt: 'Ilustração de um carro em alta velocidade sobre a curva do multiplicador, inspirada no nome do jogo crash Speed & Cash', width: 960, height: 540 },
    sources: [],
  },
  {
    slug: 'rocket-queen',
    name: 'Rocket Queen',
    provider: null,
    theme: null,
    rtp: null,
    maxWin: null,
    seoTitle: 'Rocket Queen: como funciona o jogo crash e o que conferir',
    description:
      'Entenda o Rocket Queen: como funciona a rodada desse jogo crash, por que RTP e ganho máximo não têm fonte oficial e o que muda em relação ao Aviator.',
    summary: 'O Rocket Queen é um jogo crash de tema espacial sem ficha oficial publicada por uma desenvolvedora.',
    mechanics: [
      'A rodada segue o padrão dos crash games: aposta antes do início, multiplicador subindo e parada num ponto que ninguém sabe antes. Quem sai antes recebe o valor multiplicado; quem fica perde.',
      'Catálogos de terceiros ligam o Rocket Queen a um slot do mesmo estúdio, mas não há página oficial que confirme a origem, as regras ou os números do jogo.',
    ],
    features: [],
    unverified: [
      'Quem desenvolve: atribuído por terceiros a um estúdio ligado a uma casa de apostas, sem site oficial próprio.',
      'RTP: terceiros citam 97% ou 97,2%, sem confirmação oficial.',
      'Ganho máximo: não encontramos nenhum número, nem em fontes de terceiros consistentes.',
      'Data de lançamento: só aparece em catálogos de terceiros.',
    ],
    vsAviator: [
      'O Aviator tem RTP de 97% informado pela Spribe; o RTP do Rocket Queen não tem fonte oficial.',
      'O tema é um foguete, não um avião, mas a lógica de saque antes da parada é a mesma.',
      'Sem ficha pública, não há como checar se existem versões diferentes do jogo.',
    ],
    image: { src: '/images/rocket-queen-jogo-crash-ilustracao.webp', alt: 'Ilustração de um foguete com coroa subindo sobre a curva do multiplicador, inspirada no nome do jogo crash Rocket Queen', width: 960, height: 540 },
    sources: [],
  },
];

export const crashGamePath = (slug: string) => `/jogos-crash/${slug}/`;

export const aviatorEntity = (): JsonLd =>
  gameEntity({ name: 'Aviator', url: AVIATOR_SOURCE.url, provider: 'Spribe', providerUrl: 'https://spribe.co/' });
export const crashGameEntity = (g: CrashGame): JsonLd =>
  gameEntity({ name: g.name, url: g.sources[0]?.url, provider: g.provider, providerUrl: g.providerUrl });
export const cardImage = (g: CrashGame) => g.logo ?? { src: g.image.src, alt: g.image.alt };
