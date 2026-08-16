import type { Metadata } from "next";
import { ContextualCta } from "@/components/ContextualCta";
import { PageHero } from "@/components/PageHero";
import { TicketCard } from "@/components/TicketCard";
import { ticketOffers } from "@/data/tickets";

export const metadata: Metadata = {
  title: "Ingressos",
  description: "Área oficial preparada para a divulgação de ingressos do FBC Riograndense.",
};

const ticketSteps = [
  { number: "01", title: "Escolha a partida" },
  { number: "02", title: "Selecione o ingresso" },
  { number: "03", title: "Garanta seu lugar" },
];

export default function TicketsPage() {
  return (
    <main id="conteudo">
      <PageHero
        eyebrow="Dia de Guri"
        title="Ingressos"
        intro="Tudo o que você precisa para acompanhar o Riograndense de perto."
        number="90"
      />

      <section className="section tickets-section">
        <div className="container">
          {ticketOffers.length ? (
            <div className="ticket-grid">
              {ticketOffers.map((offer) => (
                <TicketCard offer={offer} key={`${offer.date}-${offer.awayTeam}`} />
              ))}
            </div>
          ) : (
            <div className="ticket-empty-state" data-reveal>
              <span aria-hidden="true">×</span>
              <div>
                <p className="eyebrow eyebrow-dark">Bilheteria oficial</p>
                <h2>Nenhuma venda aberta no momento.</h2>
                <p>Quando houver partidas com comercialização online, os ingressos disponíveis aparecerão aqui.</p>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="ticket-process">
        <div className="container">
          <div className="ticket-process-heading" data-reveal>
            <p className="eyebrow">Experiência futura</p>
            <h2>Como funcionará</h2>
          </div>
          <div className="ticket-steps">
            {ticketSteps.map((step) => (
              <article key={step.number} data-reveal>
                <span>{step.number}</span>
                <h3>{step.title}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ContextualCta
        eyebrow="Mais perto do clube"
        title="Quem está junto ajuda a manter a história em movimento."
        href="/socio"
        label="Conhecer a área de sócio"
        light
      />
    </main>
  );
}
