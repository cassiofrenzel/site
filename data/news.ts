export type NewsArticle = {
  title: string;
  slug: string;
  summary: string;
  content: Array<{
    heading?: string;
    paragraphs: string[];
  }>;
  publishedAt?: string;
  reference: string;
  highlight: string;
  category: "Clube" | "Memória" | "Arquivo" | "Patrimônio";
  coverImage?: string;
  coverAlt?: string;
  featured: boolean;
};

export const newsArticles: NewsArticle[] = [
  {
    title: "1939: o ano em que o Riograndense conquistou o Rio Grande do Sul",
    slug: "1939-o-ano-do-titulo-gaucho",
    summary:
      "A campanha que eternizou o Guri Teimoso entre os campeões gaúchos.",
    reference: "1939",
    highlight: "Campeão Gaúcho · 1939",
    category: "Memória",
    coverImage: "/brand/escudo-riograndense.jpeg",
    coverAlt: "Escudo do Football Club Riograndense",
    featured: true,
    content: [
      {
        paragraphs: [
          "O ano de 1939 ocupa o centro da memória do Football Club Riograndense. Foi quando o clube de Rio Grande alcançou o título estadual, a principal conquista de sua trajetória centenária.",
        ],
      },
      {
        heading: "O caminho até a decisão",
        paragraphs: [
          "Depois de terminar as edições de 1937 e 1938 como vice-campeão, o Riograndense voltou a disputar o título estadual em 1939. A persistência que já marcava a trajetória escarlate encontraria naquele ano sua maior recompensa.",
        ],
      },
      {
        heading: "A campanha decisiva",
        paragraphs: [
          "A decisão diante do Grêmio Santanense foi disputada em uma série de três partidas. Depois de dois empates, o Riograndense venceu o encontro decisivo e levou o nome do extremo sul ao topo do futebol gaúcho.",
        ],
      },
      {
        heading: "O legado da conquista",
        paragraphs: [
          "Mais do que uma taça, 1939 tornou-se um ponto de encontro entre as gerações que vestiram, apoiaram e preservaram o escarlate e o ouro. A conquista segue como o maior título da história do clube e uma referência permanente para o Guri Teimoso.",
        ],
      },
    ],
  },
  {
    title: "O primeiro apito: a vitória registrada em 1910",
    slug: "primeiro-jogo-oficial-1910",
    summary:
      "O registro histórico de uma vitória por 4 a 1 que abriu os primeiros capítulos da caminhada do Guri Teimoso.",
    reference: "1910",
    highlight: "Primeiro jogo · 1910",
    category: "Arquivo",
    featured: false,
    content: [
      {
        paragraphs: [
          "O site histórico do clube registra o dia 24 de junho de 1910 como a data do primeiro jogo oficial do Riograndense. O adversário foi o União, e a partida terminou com vitória escarlate por 4 a 1.",
          "O mesmo registro atribui a Arlindo o primeiro gol da história do clube. É um daqueles pequenos grandes detalhes que ajudam a aproximar o presente das origens do futebol em Rio Grande.",
        ],
      },
      {
        heading: "Um começo vitorioso",
        paragraphs: [
          "A vitória é um dos primeiros marcos conhecidos da caminhada do clube. Data, placar e nome do autor do primeiro gol ajudam a aproximar o presente das origens do futebol em Rio Grande.",
        ],
      },
    ],
  },
  {
    title: "Torquato Pontes, um nome ligado à casa escarlate",
    slug: "torquato-pontes-casa-escarlate",
    summary:
      "A ligação histórica entre o Riograndense e o estádio que ocupa lugar especial na memória do clube.",
    reference: "Torquato Pontes",
    highlight: "Patrimônio · Torquato Pontes",
    category: "Patrimônio",
    featured: false,
    content: [
      {
        paragraphs: [
          "O Football Club Riograndense é historicamente associado ao Estádio Torquato Pontes. Registros do próprio clube situam a antiga casa na Rua Buarque de Macedo, em Rio Grande.",
          "O nome permanece ligado às lembranças do futebol na cidade e à trajetória escarlate ao longo das gerações.",
        ],
      },
      {
        heading: "Um nome na história do clube",
        paragraphs: [
          "Mais do que um endereço, o Torquato Pontes ocupa um lugar afetivo na história do Riograndense e de quem acompanhou o Guri Teimoso.",
        ],
      },
    ],
  },
  {
    title: "117 anos de uma identidade que aprendeu a resistir",
    slug: "117-anos-de-identidade-e-resistencia",
    summary:
      "Vermelho escarlate, amarelo ouro e uma história iniciada em 11 de julho de 1909, no extremo sul do Brasil.",
    reference: "117 anos",
    highlight: "Desde 1909",
    category: "Clube",
    featured: false,
    content: [
      {
        paragraphs: [
          "Fundado em Rio Grande em 11 de julho de 1909, o Riograndense atravessou diferentes épocas sem perder os elementos que formam sua identidade: o escarlate, o ouro e a ligação com a cidade.",
          "O apelido Guri Teimoso resume, com afeto, uma trajetória marcada por permanência e resistência. É uma expressão documentada e reconhecida que o novo site assume como eixo de sua narrativa institucional.",
        ],
      },
      {
        heading: "Um clube de Rio Grande",
        paragraphs: [
          "Há mais de um século, o nome Guri Teimoso acompanha a identidade de um clube profundamente ligado à cidade de Rio Grande e à memória do futebol no extremo sul do Brasil.",
        ],
      },
    ],
  },
];

export function getArticleBySlug(slug: string) {
  return newsArticles.find((article) => article.slug === slug);
}

export function formatArticleDate(date: string, long = false) {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: long ? "long" : "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T12:00:00Z`));
}
