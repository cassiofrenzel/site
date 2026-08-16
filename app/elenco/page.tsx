import type { Metadata } from "next";
import { AthleteCard } from "@/components/AthleteCard";
import { ContextualCta } from "@/components/ContextualCta";
import { PageHero } from "@/components/PageHero";
import { rosterGroups } from "@/data/roster";

export const metadata: Metadata = {
  title: "Elenco",
  description: "A estrutura oficial do elenco do Football Club Riograndense.",
};

export default function RosterPage() {
  return (
    <main id="conteudo">
      <PageHero
        eyebrow="FBC Riograndense"
        title="Elenco"
        intro="Conheça quem veste as cores do Guri Teimoso."
        number="11"
      />

      <section className="section roster-section">
        <div className="container">
          <div className="roster-intro" data-reveal>
            <p className="eyebrow eyebrow-dark">Futebol</p>
            <h2>Elenco profissional</h2>
            <p>As informações do elenco serão publicadas neste espaço.</p>
          </div>

          <div className="roster-directory">
            {rosterGroups.map((group, index) => (
              <section className="roster-group" id={group.id} key={group.id} data-reveal>
                <header>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <h3>{group.label}</h3>
                </header>
                {group.athletes.length ? (
                  <div className="athlete-grid">
                    {group.athletes.map((athlete) => (
                      <AthleteCard athlete={athlete} key={`${athlete.number}-${athlete.fullName}`} />
                    ))}
                  </div>
                ) : (
                  <div className="roster-empty-state">
                    <span>Dados oficiais</span>
                    <p>As informações desta categoria serão publicadas neste espaço.</p>
                  </div>
                )}
              </section>
            ))}
          </div>
        </div>
      </section>

      <ContextualCta
        eyebrow="Acompanhe o Guri"
        title="Notícias, memória e os próximos capítulos do clube."
        href="/noticias"
        label="Ver notícias"
      />
    </main>
  );
}
