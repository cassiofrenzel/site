import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "O Clube",
  description:
    "Conheça a identidade do Football Club Riograndense, o Guri Teimoso de Rio Grande, fundado em 1909.",
};

export default function ClubPage() {
  return (
    <main id="conteudo">
      <PageHero
        eyebrow="Football Club Riograndense"
        title={<>O clube do<br /><span>extremo sul.</span></>}
        intro="Centenário, escarlate e profundamente ligado a Rio Grande. Uma identidade construída pela permanência."
        number="1909"
      />

      <section className="section club-manifesto">
        <div className="container manifesto-grid">
          <p className="section-index">01 · Identidade</p>
          <div data-reveal>
            <h2>Guri Teimoso não é apenas um apelido.</h2>
            <p className="large-copy">
              É a síntese afetiva de um clube que atravessou 117 anos sem abrir mão
              de suas cores, de sua cidade e de seu lugar na história do futebol gaúcho.
            </p>
          </div>
        </div>
      </section>

      <section className="club-colors">
        <div className="color-block color-scarlet" data-reveal>
          <span>Escarlate</span>
          <strong>#B91617</strong>
          <p>A força principal da identidade riograndense.</p>
        </div>
        <div className="color-block color-gold" data-reveal>
          <span>Ouro</span>
          <strong>#FDE403</strong>
          <p>O brilho que marca o escudo e as grandes conquistas.</p>
        </div>
      </section>

      <section className="section values-section">
        <div className="container">
          <div className="section-heading" data-reveal>
            <div>
              <p className="eyebrow eyebrow-dark">O que nos sustenta</p>
              <h2>Três palavras.<br />Uma identidade.</h2>
            </div>
          </div>
          <div className="values-grid">
            <article data-reveal><span>01</span><h3>Tradição</h3><p>Uma história iniciada em 1909 e preservada por diferentes gerações.</p></article>
            <article data-reveal><span>02</span><h3>Resistência</h3><p>A capacidade de permanecer, recomeçar e manter viva a memória do clube.</p></article>
            <article data-reveal><span>03</span><h3>Pertencimento</h3><p>Uma ligação inseparável com Rio Grande e com o extremo sul do Brasil.</p></article>
          </div>
        </div>
      </section>

      <section className="club-facts section">
        <div className="container facts-grid">
          <div className="facts-crest" data-reveal>
            <div>
              <Image
                src="/brand/escudo-riograndense.jpeg"
                alt="Escudo oficial do Football Club Riograndense"
                width={1254}
                height={1254}
                sizes="(max-width: 820px) 70vw, 35vw"
              />
            </div>
          </div>
          <div className="facts-content" data-reveal>
            <p className="eyebrow">Ficha institucional</p>
            <dl>
              <div><dt>Nome</dt><dd>Football Club Riograndense</dd></div>
              <div><dt>Fundação</dt><dd>11 de julho de 1909</dd></div>
              <div><dt>Cidade</dt><dd>Rio Grande · RS</dd></div>
              <div><dt>Cores</dt><dd>Vermelho escarlate e amarelo ouro</dd></div>
              <div><dt>Apelido</dt><dd>Guri Teimoso</dd></div>
              <div><dt>Principal conquista</dt><dd>Campeonato Gaúcho de 1939</dd></div>
            </dl>
          </div>
        </div>
      </section>

      <section className="inline-cta">
        <div className="container" data-reveal>
          <p>Da fundação ao título estadual</p>
          <h2>Conheça os capítulos que formaram o Guri.</h2>
          <Link className="button" href="/historia">Ver nossa história <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
    </main>
  );
}
