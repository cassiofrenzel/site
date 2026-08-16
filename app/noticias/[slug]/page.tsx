import type { Metadata } from "next";
import Image from "next/image";
import { SiteLink as Link } from "@/components/SiteLink";
import { notFound } from "next/navigation";
import { NewsCard } from "@/components/NewsCard";
import {
  formatArticleDate,
  getArticleBySlug,
  newsArticles,
} from "@/data/news";
import { absoluteUrl, getRequestBaseUrl } from "@/lib/urls";

type NewsDetailProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return newsArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: NewsDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    return {
      title: "Notícia não encontrada",
      robots: { index: false, follow: false },
    };
  }

  const base = await getRequestBaseUrl();
  const images = article.coverImage
    ? [{ url: absoluteUrl(article.coverImage, base), alt: article.coverAlt ?? article.title }]
    : [];

  return {
    title: article.title,
    description: article.summary,
    openGraph: {
      type: "article",
      title: article.title,
      description: article.summary,
      ...(article.publishedAt ? { publishedTime: article.publishedAt } : {}),
      images,
    },
    twitter: {
      card: article.coverImage ? "summary_large_image" : "summary",
      title: article.title,
      description: article.summary,
      images: article.coverImage ? images.map((image) => image.url) : [],
    },
  };
}

export default async function NewsDetailPage({ params }: NewsDetailProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const related = newsArticles.filter((item) => item.slug !== article.slug).slice(0, 2);

  return (
    <main id="conteudo">
      <article className="article-page">
        <header className={`article-hero ${article.coverImage ? "has-cover" : ""}`}>
          <div className="article-orbit" aria-hidden="true" />
          <div className="container article-hero-grid">
            <div data-reveal>
              <nav className="breadcrumbs" aria-label="Caminho da página">
                <Link href="/">Início</Link><span>/</span><Link href="/noticias">Notícias</Link><span>/</span><span>{article.category}</span>
              </nav>
              <div className="news-meta news-meta-light">
                <span>{article.category}</span>
                {article.publishedAt ? (
                  <time dateTime={article.publishedAt}>{formatArticleDate(article.publishedAt, true)}</time>
                ) : (
                  <strong>{article.reference}</strong>
                )}
              </div>
              <h1>{article.title}</h1>
              <p>{article.summary}</p>
            </div>
            {article.coverImage ? (
              <div className="article-cover" data-reveal>
                <div className="article-cover-rings" aria-hidden="true" />
                <Image
                  src={article.coverImage}
                  alt={article.coverAlt ?? ""}
                  width={1254}
                  height={1254}
                  sizes="(max-width: 820px) 72vw, 32vw"
                />
              </div>
            ) : (
              <div className="article-year" aria-hidden="true" data-reveal>
                <span>{article.reference}</span>
              </div>
            )}
          </div>
        </header>

        <div className="article-layout container">
          <aside className="article-aside" data-reveal>
            <span>Football Club Riograndense</span>
            <strong>{article.highlight}</strong>
            <Link href="/historia">Conheça nossa história <span aria-hidden="true">↗</span></Link>
          </aside>
          <div className="article-body" data-reveal>
            {article.content.map((section, index) => (
              <section key={`${article.slug}-${index}`}>
                {section.heading ? <h2>{section.heading}</h2> : null}
                {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {index === 0 ? (
                  <div className="article-highlight" aria-label={article.highlight}>
                    <span>{article.category}</span>
                    <strong>{article.highlight}</strong>
                  </div>
                ) : null}
              </section>
            ))}
            <Link className="back-link" href="/noticias">← Voltar para notícias</Link>
          </div>
        </div>
      </article>

      <section className="section related-news">
        <div className="container">
          <div className="section-heading" data-reveal>
            <div><p className="eyebrow eyebrow-dark">Continue no acervo</p><h2>Outras histórias.</h2></div>
          </div>
          <div className="related-grid">
            {related.map((item) => <NewsCard article={item} key={item.slug} />)}
          </div>
        </div>
      </section>
    </main>
  );
}
