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
        eyebrow="A casa na memória"
        title={<>Torquato<br /><span>Pontes.</span></>}
        intro="Um nome historicamente associado ao Riograndense e às lembranças do futebol em Rio Grande."
        number="TP"
      />

      <section className="section stadium-story">
        <div className="container manifesto-grid">
          <p className="section-index">Patrimônio · Rio Grande</p>
          <div data-reveal>
            <h2>Um lugar que pertence à narrativa escarlate.</h2>
            <p className="large-copy">
              O antigo Torquato Pontes ficava na Rua Buarque de Macedo, segundo
              registros do próprio clube. Mais do que um endereço, o estádio ocupa
              um lugar afetivo na história do Riograndense.
            </p>
          </div>
        </div>
      </section>

      <section className="stadium-field-section">
        <div className="container stadium-detail-grid">
          <div className="stadium-field" aria-label="Representação gráfica de um campo de futebol" data-reveal>
            <span className="field-center" />
            <span className="field-box field-box-left" />
            <span className="field-box field-box-right" />
            <strong>Guri<br />Teimoso</strong>
          </div>
          <div className="stadium-detail-copy" data-reveal>
            <p className="eyebrow">Informação responsável</p>
            <h2>Pronto para dados oficiais.</h2>
            <p>
              Endereço atual, capacidade, acessos e condições de visitação não são
              apresentados nesta demonstração porque precisam de confirmação direta
              com a direção do clube.
            </p>
            <ul>
              <li><span>01</span> Localização e rota de acesso</li>
              <li><span>02</span> Capacidade e infraestrutura</li>
              <li><span>03</span> Fotografias e acervo autorizados</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="stadium-archive section">
        <div className="container">
          <div className="section-heading" data-reveal>
            <div>
              <p className="eyebrow eyebrow-dark">Próxima etapa</p>
              <h2>Um acervo para<br />a casa do Guri.</h2>
            </div>
            <p>
              Esta área poderá reunir plantas, fotos, relatos e documentos — sem
              recorrer a imagens genéricas que não pertençam à história do clube.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
