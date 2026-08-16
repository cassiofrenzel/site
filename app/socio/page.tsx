import type { Metadata } from "next";
import Image from "next/image";
import { ContextualCta } from "@/components/ContextualCta";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Sócio",
  description: "Um espaço pensado para aproximar o FBC Riograndense de quem carrega suas cores.",
};

const memberPrinciples = [
  {
    title: "Mais perto do clube",
    copy: "Centralize sua relação com o Riograndense em um único lugar.",
  },
  {
    title: "Identidade",
    copy: "Leve o Guri Teimoso com você dentro e fora de campo.",
  },
  {
    title: "Participação",
    copy: "Fortaleça uma história construída em Rio Grande desde 1909.",
  },
];

const memberFeatures = [
  "Cadastro",
  "Carteirinha digital",
  "Pagamentos",
  "Situação da mensalidade",
  "Benefícios",
  "Dados cadastrais",
];

export default function MembershipPage() {
  return (
    <main id="conteudo">
      <PageHero
        eyebrow="Faça parte"
        title={<>Mais perto<br /><span>do Guri.</span></>}
        intro="Um espaço pensado para aproximar ainda mais o Football Club Riograndense de quem carrega suas cores."
        number="1909"
        action={{
          href: "mailto:fbcriograndensediretoria@gmail.com?subject=Interesse%20em%20ser%20s%C3%B3cio%20do%20FBC%20Riograndense",
          label: "Quero ser sócio",
        }}
      />

      <section className="section membership-principles">
        <div className="container">
          <div className="section-heading" data-reveal>
            <div>
              <p className="eyebrow eyebrow-dark">Pertencimento</p>
              <h2>Um clube feito por quem está junto.</h2>
            </div>
          </div>
          <div className="membership-cards">
            {memberPrinciples.map((principle, index) => (
              <article key={principle.title} data-reveal>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{principle.title}</h3>
                <p>{principle.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="member-area section" id="area-do-socio">
        <div className="container member-area-grid">
          <div className="member-area-copy" data-reveal>
            <p className="eyebrow">Estrutura preparada</p>
            <h2>Área do Sócio</h2>
            <p>
              Um ambiente futuro para organizar o vínculo de cada sócio com o clube,
              seguindo a mesma identidade escarlate e ouro do Riograndense.
            </p>
          </div>
          <div className="member-area-visual" data-reveal>
            <div className="membership-card-preview">
              <Image
                alt="Escudo do Football Club Riograndense"
                height={1254}
                src="/brand/escudo-riograndense.jpeg"
                width={1254}
              />
              <div>
                <span>Football Club Riograndense</span>
                <strong>Guri Teimoso</strong>
                <small>Área institucional do sócio</small>
              </div>
              <b aria-hidden="true">1909</b>
            </div>
            <div className="member-feature-list">
              {memberFeatures.map((feature, index) => (
                <div key={feature}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <p>{feature}</p>
                  <small>Estrutura prevista</small>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ContextualCta
        eyebrow="Empresas também podem participar"
        title="Associe sua marca à história do Guri Teimoso."
        href="/patrocinios"
        label="Conhecer patrocínios"
      />
    </main>
  );
}
