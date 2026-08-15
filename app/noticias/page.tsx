import type { Metadata } from "next";
import { NewsFeed } from "@/components/NewsFeed";
import { PageHero } from "@/components/PageHero";
import { newsArticles } from "@/data/news";

export const metadata: Metadata = {
  title: "Notícias",
  description:
    "Notícias, memória e conteúdo institucional do Football Club Riograndense.",
};

export default function NewsPage() {
  return (
    <main id="conteudo">
      <PageHero
        eyebrow="Caderno do Guri"
        title={<>Notícias &<br /><span>memória.</span></>}
        intro="Uma área editorial preparada para aproximar o clube de sua comunidade e organizar seu acervo."
        number="FC"
      />

      <section className="section news-index">
        <div className="container">
          <div className="content-disclaimer" data-reveal>
            <strong>Conteúdo de demonstração</strong>
            <p>
              As pautas abaixo usam somente informações históricas pesquisadas.
              Em uma próxima fase, a equipe do clube poderá publicar e atualizar
              notícias por um painel simples.
            </p>
          </div>
          <NewsFeed articles={newsArticles} />
        </div>
      </section>
    </main>
  );
}
