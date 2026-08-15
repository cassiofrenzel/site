import type { ReactNode } from "react";

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  intro: string;
  number?: string;
  compact?: boolean;
};

export function PageHero({ eyebrow, title, intro, number, compact = false }: PageHeroProps) {
  return (
    <section className={`page-hero${compact ? " page-hero-compact" : ""}`}>
      <div className="page-hero-ring" aria-hidden="true" />
      {number ? <span className="page-hero-number" aria-hidden="true">{number}</span> : null}
      <div className="container page-hero-inner" data-reveal>
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="page-hero-intro">{intro}</p>
      </div>
    </section>
  );
}
