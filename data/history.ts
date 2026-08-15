export type HistoryMilestone = {
  year: string;
  title: string;
  description: string;
  featured?: boolean;
};

export const historyMilestones: HistoryMilestone[] = [
  {
    year: "1909",
    title: "Nasce em Rio Grande",
    description:
      "O Football Club Riograndense é fundado em 11 de julho, no extremo sul do Brasil.",
  },
  {
    year: "1910",
    title: "Primeiro jogo oficial",
    description:
      "O registro histórico do clube aponta vitória por 4 a 1 diante do União, em 24 de junho.",
  },
  {
    year: "1921",
    title: "Primeiro título municipal",
    description:
      "O primeiro troféu municipal citado nos registros históricos do clube.",
  },
  {
    year: "1937–38",
    title: "Duas campanhas de destaque",
    description:
      "O Riograndense alcança o vice-campeonato gaúcho em duas temporadas consecutivas.",
  },
  {
    year: "1939",
    title: "Campeão Gaúcho",
    description:
      "A conquista estadual diante do Grêmio Santanense eterniza o escarlate e o ouro no futebol gaúcho.",
    featured: true,
  },
  {
    year: "1946",
    title: "Novo vice estadual",
    description:
      "Mais uma campanha relevante do clube no cenário do Rio Grande do Sul.",
  },
  {
    year: "1957",
    title: "Entre os três do estado",
    description:
      "Registros históricos apontam o terceiro lugar no campeonato gaúcho.",
  },
  {
    year: "Hoje",
    title: "A história permanece",
    description:
      "O Guri Teimoso segue como patrimônio esportivo e cultural de Rio Grande, pronto para novos capítulos.",
  },
];
