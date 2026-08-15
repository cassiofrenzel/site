export type NewsArticle = {
  title: string;
  slug: string;
  summary: string;
  content: Array<{
    heading?: string;
    paragraphs: string[];
  }>;
  publishedAt: string;
  category: "Clube" | "Memória" | "Arquivo" | "Patrimônio";
  coverImage?: string;
  coverAlt?: string;
  featured: boolean;
};

export const newsArticles: NewsArticle[] = [
  {
    title: "1939: o ano em que o extremo sul conquistou o Rio Grande",
    slug: "1939-o-ano-do-titulo-gaucho",
    summary:
      "A campanha que levou o Riograndense à maior conquista de sua história e eternizou uma geração escarlate.",
    publishedAt: "2026-07-11",
    category: "Memória",
    coverImage: "/brand/escudo-riograndense.jpeg",
    coverAlt: "Escudo do Football Club Riograndense",
    featured: true,
    content: [
      {
        paragraphs: [
          "O ano de 1939 ocupa o centro da memória do Football Club Riograndense. Foi quando o clube de Rio Grande alcançou o título estadual, a principal conquista de sua trajetória centenária.",
          "A decisão diante do Grêmio Santanense foi disputada em uma série de três partidas. Depois de dois empates, o Riograndense venceu o encontro decisivo e levou o nome do extremo sul ao topo do futebol gaúcho.",
        ],
      },
      {
        heading: "Um marco que atravessa gerações",
        paragraphs: [
          "Mais do que uma taça, 1939 se tornou um ponto de encontro entre as gerações que vestiram, apoiaram e preservaram o escarlate e o ouro. O feito segue como referência da força construída pelo clube desde 1909.",
          "Esta prévia apresenta uma síntese baseada em registros históricos consultados. A versão institucional definitiva poderá incorporar documentos, fotografias e depoimentos validados pelo clube.",
        ],
      },
    ],
  },
  {
    title: "O primeiro apito: a vitória registrada em 1910",
    slug: "primeiro-jogo-oficial-1910",
    summary:
      "O registro histórico de uma vitória por 4 a 1 que abriu os primeiros capítulos da caminhada do Guri Teimoso.",
    publishedAt: "2026-06-24",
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
        heading: "Memória em construção",
        paragraphs: [
          "Preservar datas, nomes e relatos é parte essencial de uma presença digital duradoura. Uma futura área de acervo poderá reunir documentos e contribuições da comunidade, sempre com curadoria do clube.",
        ],
      },
    ],
  },
  {
    title: "Torquato Pontes, um nome ligado à casa escarlate",
    slug: "torquato-pontes-casa-escarlate",
    summary:
      "A ligação histórica entre o Riograndense e o estádio que ocupa lugar especial na memória do clube.",
    publishedAt: "2026-05-18",
    category: "Patrimônio",
    featured: false,
    content: [
      {
        paragraphs: [
          "O Football Club Riograndense é historicamente associado ao Estádio Torquato Pontes. Registros do próprio clube situam a antiga casa na Rua Buarque de Macedo, em Rio Grande.",
          "Endereço, capacidade e condições atuais precisam ser confirmados diretamente com a direção antes de uma publicação oficial. Por isso, esta prévia trata o estádio como patrimônio de memória, sem apresentar dados atuais ainda não validados.",
        ],
      },
      {
        heading: "Uma seção pronta para crescer",
        paragraphs: [
          "A área dedicada ao estádio foi preparada para receber futuramente informações oficiais, orientações de acesso, registros históricos e imagens autorizadas pelo clube.",
        ],
      },
    ],
  },
  {
    title: "117 anos de uma identidade que aprendeu a resistir",
    slug: "117-anos-de-identidade-e-resistencia",
    summary:
      "Vermelho escarlate, amarelo ouro e uma história iniciada em 11 de julho de 1909, no extremo sul do Brasil.",
    publishedAt: "2026-04-29",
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
        heading: "Presença para o próximo capítulo",
        paragraphs: [
          "Uma presença digital oficial pode organizar essa memória e oferecer ao clube um canal simples para publicar notícias no futuro. Nesta primeira fase, os conteúdos são locais e demonstrativos; a arquitetura já permite trocar a fonte por um CMS sem reconstruir a interface.",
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
