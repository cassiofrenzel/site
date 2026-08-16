import type { ReactNode } from "react";
import { SiteLink as Link } from "@/components/SiteLink";

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  intro: string;
  number?: string;
  compact?: boolean;
  action?: {
    href: string;
    label: string;
  };
};

export function PageHero({ eyebrow, title, intro, number, compact = false, action }: PageHeroProps) {
  return (
    <section className={`page-hero${compact ? " page-hero-compact" : ""}`}>
      <div className="page-hero-ring" aria-hidden="true" />
      {number ? <span className="page-hero-number" aria-hidden="true">{number}</span> : null}
      <div className="container page-hero-inner" data-reveal>
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="page-hero-intro">{intro}</p>
        {action ? (
          <Link className="button page-hero-action" href={action.href}>
            {action.label} <span aria-hidden="true">↘</span>
          </Link>
        ) : null}
      </div>
    </section>
  );
}
