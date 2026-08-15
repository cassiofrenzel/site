import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { historyMilestones } from "@/data/history";

export const metadata: Metadata = {
  title: "História",
  description:
    "Linha do tempo do FBC Riograndense: da fundação em 1909 ao título de Campeão Gaúcho de 1939.",
};

export default function HistoryPage() {
  return (
    <main id="conteudo">
      <PageHero
        eyebrow="Nossa história"
        title={<>O tempo passa.<br /><span>O Guri fica.</span></>}
        intro="Mais de um século entre a fundação em Rio Grande e a permanência de uma das identidades mais singulares do futebol gaúcho."
        number="117"
      />

      <section className="section history-intro">
        <div className="container manifesto-grid">
          <p className="section-index">1909 → Hoje</p>
          <div data-reveal>
            <h2>Uma história contada por marcos confirmados.</h2>
            <p className="large-copy">
              Esta linha do tempo evita versões controversas e dados atuais ainda
              não validados. É uma base segura para receber o acervo oficial do clube.
            </p>
          </div>
        </div>
      </section>

      <section className="timeline-section">
        <div className="container timeline">
          {historyMilestones.map((milestone, index) => (
            <article
              className={milestone.featured ? "timeline-item is-featured" : "timeline-item"}
              key={`${milestone.year}-${milestone.title}`}
              data-reveal
            >
              <span className="timeline-index">{String(index + 1).padStart(2, "0")}</span>
              <time>{milestone.year}</time>
              <div>
                <h2>{milestone.title}</h2>
                <p>{milestone.description}</p>
              </div>
              {milestone.featured ? <strong>Maior conquista</strong> : null}
            </article>
          ))}
        </div>
      </section>

      <section className="history-1939">
        <div className="history-1939-number" aria-hidden="true">1939</div>
        <div className="container history-1939-content" data-reveal>
          <p className="eyebrow">Campeão Gaúcho</p>
          <h2>Três partidas.<br />Uma conquista eterna.</h2>
          <p>
            A série decisiva contra o Grêmio Santanense teve dois empates e uma
            vitória do Riograndense. O desfecho colocou o clube no ponto mais alto
            do futebol estadual.
          </p>
          <Link className="button" href="/noticias/1939-o-ano-do-titulo-gaucho">
            Ler especial de 1939 <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>

      <section className="source-note section">
        <div className="container" data-reveal>
          <span>Nota de precisão histórica</span>
          <p>
            O conteúdo desta prévia foi consolidado a partir de fontes históricas
            e institucionais consultadas em agosto de 2026. Nomes, documentos e
            detalhes adicionais serão incorporados após validação direta do clube.
          </p>
        </div>
      </section>
    </main>
  );
}
