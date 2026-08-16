import Image from "next/image";
import { SiteLink as Link } from "@/components/SiteLink";
import type { NewsArticle } from "@/data/news";
import { formatArticleDate } from "@/data/news";

type NewsCardProps = {
  article: NewsArticle;
  large?: boolean;
};

export function NewsCard({ article, large = false }: NewsCardProps) {
  return (
    <article
      className={`news-card ${article.coverImage ? "has-image" : "is-typographic"} ${large ? "is-large" : ""}`}
      data-category={article.category}
      data-reveal
    >
      {article.coverImage ? (
        <div className="news-card-image">
          <Image
            src={article.coverImage}
            alt={article.coverAlt ?? ""}
            width={1254}
            height={1254}
            sizes={large ? "(max-width: 820px) 100vw, 60vw" : "(max-width: 820px) 100vw, 40vw"}
          />
        </div>
      ) : (
        <div className="news-card-graphic" aria-hidden="true">
          <span>{article.reference}</span>
        </div>
      )}
      <div className="news-card-content">
        <div className="news-meta">
          <span>{article.category}</span>
          {article.publishedAt ? (
            <time dateTime={article.publishedAt}>{formatArticleDate(article.publishedAt)}</time>
          ) : (
            <strong>{article.reference}</strong>
          )}
        </div>
        <h3>{article.title}</h3>
        <p>{article.summary}</p>
        <Link href={`/noticias/${article.slug}`} aria-label={`Ler: ${article.title}`}>
          Ler matéria <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </article>
  );
}
