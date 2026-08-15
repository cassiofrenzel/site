import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { NewsCard } from "@/components/NewsCard";
import { newsArticles } from "@/data/news";

export const metadata: Metadata = {
  title: "Guri Teimoso — Desde 1909",
  description:
    "Football Club Riograndense, o Guri Teimoso de Rio Grande. Fundado em 1909 e Campeão Gaúcho de 1939.",
};

export default function Home() {
  return (
    <main id="conteudo">
      <section className="home-hero" aria-labelledby="hero-title">
        <div className="hero-rings" aria-hidden="true" />
        <div className="hero-grid container">
          <div className="hero-copy" data-reveal>
            <p className="eyebrow">Football Club Riograndense · Desde 1909</p>
            <h1 id="hero-title">
              Guri
              <span>Teimoso</span>
            </h1>
            <p className="hero-intro">
              Tradição escarlate no extremo sul do Brasil. Uma história de
              resistência que atravessa gerações.
            </p>
            <Link className="button" href="/historia">
              Conheça nossa história <span aria-hidden="true">↗</span>
            </Link>
          </div>

          <div className="crest-stage" data-reveal>
            <span className="year-orbit" aria-hidden="true">1909</span>
            <div className="crest-halo">
              <Image
                src="/brand/escudo-riograndense.jpeg"
                alt="Escudo do Football Club Riograndense"
                width={1254}
                height={1254}
                sizes="(max-width: 820px) 72vw, 36vw"
                priority
              />
            </div>
            <div className="champion-stamp">
              <small>Campeão Gaúcho</small>
              <strong>1939</strong>
            </div>
          </div>
        </div>

        <div className="hero-footer container" aria-label="Marcos do clube">
          <span>11 · 07 · 1909</span>
          <span className="hero-rule" />
          <span>Rio Grande · Extremo Sul</span>
        </div>
      </section>

      <section className="section news-section">
        <div className="container">
          <div className="section-heading" data-reveal>
            <div>
              <p className="eyebrow eyebrow-dark">Últimas notícias</p>
              <h2>O Guri Teimoso<br />dentro e fora de campo.</h2>
            </div>
            <div className="section-heading-aside news-heading-action">
              <Link className="text-link" href="/noticias">Ver todas as notícias <span>↗</span></Link>
            </div>
          </div>

          <div className="news-grid">
            {newsArticles.slice(0, 3).map((article, index) => (
              <NewsCard article={article} large={index === 0} key={article.slug} />
            ))}
          </div>
        </div>
      </section>

      <section className="guri-art-section" aria-label="Arte institucional do Guri Teimoso">
        <div className="guri-art-frame" data-reveal>
          <Image
            src="/brand/arte-guri-teimoso.png"
            alt="Arte institucional Guri Teimoso do Football Club Riograndense"
            fill
            sizes="100vw"
          />
        </div>
      </section>

      <section className="identity-band" aria-label="Marcos da identidade do clube">
        <div className="identity-track">
          <span>117 anos de história</span><i>✦</i>
          <span>Campeão Gaúcho · 1939</span><i>✦</i>
          <span>Rio Grande · RS</span><i>✦</i>
          <span>Guri Teimoso</span><i>✦</i>
        </div>
      </section>

      <section className="history-snapshot section">
        <div className="history-watermark" aria-hidden="true">117</div>
        <div className="container">
          <div className="section-heading section-heading-light" data-reveal>
            <div>
              <p className="eyebrow">Uma linha que não se rompe</p>
              <h2>De 1909<br />até hoje.</h2>
            </div>
            <p className="history-lead">
              O tempo mudou o futebol. Não mudou o pertencimento ao escarlate
              e ao ouro.
            </p>
          </div>

          <div className="milestone-row">
            <article data-reveal>
              <span>01</span>
              <strong>1909</strong>
              <h3>Fundação</h3>
              <p>11 de julho. Rio Grande ganha um clube que aprenderia a persistir.</p>
            </article>
            <article className="milestone-featured" data-reveal>
              <span>02</span>
              <strong>1939</strong>
              <h3>Campeão Gaúcho</h3>
              <p>A maior conquista: o Guri Teimoso chega ao topo do Rio Grande do Sul.</p>
            </article>
            <article data-reveal>
              <span>03</span>
              <strong>Hoje</strong>
              <h3>Identidade</h3>
              <p>Uma memória esportiva de Rio Grande que segue pedindo novos capítulos.</p>
            </article>
          </div>

          <Link className="button button-outline" href="/historia">
            Percorrer a linha do tempo <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>

      <section className="champion-section">
        <div className="champion-copy" data-reveal>
          <p className="eyebrow eyebrow-dark">O ano inesquecível</p>
          <h2>Campeão<br />Gaúcho.</h2>
          <p>
            Em 1939, o Riograndense escreveu seu nome entre os campeões do estado.
            Uma conquista que ainda reverbera no extremo sul.
          </p>
          <Link className="text-link" href="/noticias/1939-o-ano-do-titulo-gaucho">
            Relembre a conquista <span>↗</span>
          </Link>
        </div>
        <div className="champion-visual" aria-label="Ano do título: 1939" data-reveal>
          <span className="champion-prefix">19</span>
          <strong>39</strong>
          <div className="champion-seal">
            <Image
              src="/brand/escudo-riograndense.jpeg"
              alt=""
              aria-hidden="true"
              width={1254}
              height={1254}
            />
          </div>
        </div>
      </section>

      <section className="stadium-teaser section">
        <div className="container stadium-grid">
          <div className="stadium-graphic" aria-hidden="true" data-reveal>
            <span className="stadium-ring stadium-ring-one" />
            <span className="stadium-ring stadium-ring-two" />
            <strong>TP</strong>
            <small>Rio Grande · RS</small>
          </div>
          <div className="stadium-copy" data-reveal>
            <p className="eyebrow eyebrow-dark">A casa na memória</p>
            <h2>Torquato<br />Pontes.</h2>
            <p>
              O Torquato Pontes faz parte da memória do Football Club Riograndense
              e da história do futebol na cidade de Rio Grande.
            </p>
            <Link className="button button-dark" href="/estadio">
              Conheça esta história <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="closing-cta">
        <div className="closing-ring" aria-hidden="true" />
        <div className="container closing-inner" data-reveal>
          <p>Football Club Riograndense</p>
          <h2>Uma história<br />teimosa por natureza.</h2>
          <Link className="button" href="/clube">
            Conheça o clube <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
