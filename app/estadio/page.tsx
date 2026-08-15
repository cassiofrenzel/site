import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Estádio Torquato Pontes",
  description:
    "A ligação histórica entre o Football Club Riograndense e o Estádio Torquato Pontes, em Rio Grande.",
};

export default function StadiumPage() {
  return (
    <main id="conteudo">
      <PageHero
        eyebrow="Torquato Pontes"
        title={<>A casa histórica<br /><span>do Guri.</span></>}
        intro="O Torquato Pontes faz parte da memória do Football Club Riograndense e da história do futebol na cidade de Rio Grande."
        number="TP"
        compact
      />

      <section className="stadium-field-section">
        <div className="container stadium-detail-grid">
          <div className="stadium-field" aria-hidden="true" data-reveal>
            <span className="field-center" />
            <span className="field-box field-box-left" />
            <span className="field-box field-box-right" />
            <strong>Guri<br />Teimoso</strong>
          </div>
          <div className="stadium-detail-copy" data-reveal>
            <p className="eyebrow">Patrimônio escarlate</p>
            <h2>Um nome que atravessa gerações.</h2>
            <p>
              O antigo Torquato Pontes ficava na Rua Buarque de Macedo, segundo
              registros do próprio clube. Mais do que um endereço, ocupa um lugar
              afetivo na história do Riograndense.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
