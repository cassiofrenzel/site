import type { Metadata } from "next";
import Image from "next/image";
import { SiteLink as Link } from "@/components/SiteLink";
import { NewsCard } from "@/components/NewsCard";
import { newsArticles } from "@/data/news";

const portalLinks = [
  {
    href: "/elenco",
    title: "Elenco",
    copy: "Quem entra em campo pelo escarlate e ouro.",
    action: "Ver elenco",
    marker: "11",
  },
  {
    href: "/ingressos",
    title: "Ingressos",
    copy: "Seu lugar perto do Guri Teimoso.",
    action: "Ver ingressos",
    marker: "90'",
  },
  {
    href: "/socio",
    title: "Seja sócio",
    copy: "Faça parte de quem mantém essa história viva.",
    action: "Conhecer",
    marker: "+",
  },
  {
    href: "/patrocinios",
    title: "Patrocine o Guri",
    copy: "Sua marca junto de uma história centenária.",
    action: "Saiba mais",
    marker: "1909",
  },
];

export const metadata: Metadata = {
  title: "Guri Teimoso — Desde 1909",
  description:
    "Football Club Riograndense, o Guri Teimoso de Rio Grande. Fundado em 1909 e Campeão Gaúcho de 1939.",
};

export default function Home() {
  return (
    <main id="conteudo">
      <section className="guri-art-section guri-art-hero" aria-label="Guri Teimoso">
        <div className="guri-art-frame" data-reveal>
          <Image
            src="/brand/arte-guri-teimoso.png"
            alt="Arte institucional Guri Teimoso do Football Club Riograndense"
            fill
            sizes="100vw"
            priority
          />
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

          <div className="news-grid news-grid-single">
            <NewsCard article={newsArticles[0]} large />
          </div>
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

      <section className="portal-hub section">
        <div className="container">
          <div className="portal-hub-heading" data-reveal>
            <p className="eyebrow eyebrow-dark">Mais Riograndense</p>
            <h2>Viva o Guri.</h2>
          </div>
          <div className="portal-link-grid">
            {portalLinks.map((item, index) => (
              <Link className={`portal-link-card portal-link-${index + 1}`} href={item.href} key={item.href} data-reveal>
                <span className="portal-card-index">0{index + 1}</span>
                <span className="portal-card-marker" aria-hidden="true">{item.marker}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.copy}</p>
                  <strong>{item.action} <span aria-hidden="true">→</span></strong>
                </div>
              </Link>
            ))}
          </div>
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
