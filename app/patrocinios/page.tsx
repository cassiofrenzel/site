import type { Metadata } from "next";
import { ContextualCta } from "@/components/ContextualCta";
import { PageHero } from "@/components/PageHero";
import { SponsorshipForm } from "@/components/SponsorshipForm";

export const metadata: Metadata = {
  title: "Patrocínios",
  description: "Conheça a estrutura de parcerias e fale com o FBC Riograndense.",
};

const sponsorTiers = ["Patrocinador Master", "Patrocinadores", "Apoiadores", "Parceiros"];

const reasons = [
  { title: "Tradição", copy: "Uma história construída desde 1909." },
  { title: "Identidade Local", copy: "Uma marca esportiva diretamente ligada a Rio Grande." },
  { title: "Comunidade", copy: "Uma relação que atravessa gerações de torcedores." },
  {
    title: "Presença Digital",
    copy: "Novas possibilidades de relacionamento e exposição também no ambiente digital.",
  },
];

export default function SponsorshipPage() {
  return (
    <main id="conteudo">
      <PageHero
        eyebrow="Parceiros do Guri"
        title={<>Sua marca também pode<br /><span>fazer parte dessa história.</span></>}
        intro="Associe sua empresa a um clube centenário, profundamente ligado à cidade de Rio Grande e à história do futebol gaúcho."
        compact
        action={{ href: "#quero-patrocinar", label: "Quero patrocinar" }}
      />

      <section className="section sponsor-showcase">
        <div className="container">
          <div className="section-heading" data-reveal>
            <div>
              <p className="eyebrow eyebrow-dark">Parcerias oficiais</p>
              <h2>Quem está com o Guri</h2>
            </div>
            <p>Os parceiros oficiais serão apresentados neste espaço assim que a relação for fornecida pelo clube.</p>
          </div>
          <div className="sponsor-tiers">
            {sponsorTiers.map((tier, index) => (
              <article key={tier} data-reveal>
                <header><span>{String(index + 1).padStart(2, "0")}</span><h3>{tier}</h3></header>
                <div><p>Logos oficiais serão publicados aqui.</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section sponsorship-reasons">
        <div className="container">
          <div className="sponsorship-reasons-heading" data-reveal>
            <p className="eyebrow">Parceria com identidade</p>
            <h2>Mais do que exposição de marca.</h2>
          </div>
          <div className="reason-grid">
            {reasons.map((reason, index) => (
              <article key={reason.title} data-reveal>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{reason.title}</h3>
                <p>{reason.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sponsorship-contact section" id="quero-patrocinar">
        <div className="container sponsorship-contact-grid">
          <div data-reveal>
            <p className="eyebrow eyebrow-dark">Contato comercial</p>
            <h2>Quero patrocinar</h2>
            <p>Conte como sua empresa gostaria de caminhar junto com o Football Club Riograndense.</p>
          </div>
          <SponsorshipForm />
        </div>
      </section>

      <ContextualCta
        eyebrow="Conheça nossa identidade"
        title="Uma história escarlate e ouro desde 1909."
        href="/clube"
        label="Conhecer o clube"
      />
    </main>
  );
}
