import { SiteLink as Link } from "@/components/SiteLink";

type ContextualCtaProps = {
  eyebrow: string;
  title: string;
  href: string;
  label: string;
  light?: boolean;
};

export function ContextualCta({ eyebrow, title, href, label, light = false }: ContextualCtaProps) {
  return (
    <section className={`contextual-cta${light ? " is-light" : ""}`}>
      <div className="container contextual-cta-inner" data-reveal>
        <div>
          <p>{eyebrow}</p>
          <h2>{title}</h2>
        </div>
        <Link className={light ? "button button-dark" : "button"} href={href}>
          {label} <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </section>
  );
}
