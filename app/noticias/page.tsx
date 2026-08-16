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
  const featuredArticles = newsArticles.slice(0, 1);

  return (
    <main id="conteudo">
      <PageHero
        eyebrow="Football Club Riograndense"
        title={<>Notícias</>}
        intro="Acompanhe as novidades, histórias e comunicados do Guri Teimoso."
        number="FC"
      />

      <section className="section news-index">
        <div className="container">
          <NewsFeed articles={featuredArticles} />
        </div>
      </section>
    </main>
  );
}
