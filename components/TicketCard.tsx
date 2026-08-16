import { SiteLink as Link } from "@/components/SiteLink";

export type TicketSector = {
  name: string;
  price: string;
};

export type TicketOffer = {
  homeTeam: string;
  awayTeam: string;
  competition: string;
  date: string;
  time: string;
  venue: string;
  sectors: TicketSector[];
  startingPrice?: string;
  purchaseUrl?: string;
};

type TicketCardProps = {
  offer: TicketOffer;
};

export function TicketCard({ offer }: TicketCardProps) {
  return (
    <article className="ticket-card">
      <p>{offer.competition}</p>
      <div className="ticket-matchup">
        <strong>{offer.homeTeam}</strong>
        <span aria-label="versus">×</span>
        <strong>{offer.awayTeam}</strong>
      </div>
      <dl>
        <div><dt>Data</dt><dd>{offer.date} · {offer.time}</dd></div>
        <div><dt>Local</dt><dd>{offer.venue}</dd></div>
      </dl>
      {offer.sectors.length ? (
        <ul>
          {offer.sectors.map((sector) => (
            <li key={sector.name}><span>{sector.name}</span><strong>{sector.price}</strong></li>
          ))}
        </ul>
      ) : null}
      {offer.startingPrice ? <p className="ticket-price">A partir de {offer.startingPrice}</p> : null}
      {offer.purchaseUrl ? (
        <Link className="button button-dark" href={offer.purchaseUrl}>
          Comprar ingresso <span aria-hidden="true">→</span>
        </Link>
      ) : null}
    </article>
  );
}
