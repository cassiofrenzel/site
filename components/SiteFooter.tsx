import Image from "next/image";
import { SocialLinks } from "@/components/SocialLinks";
import { SiteLink as Link } from "@/components/SiteLink";

const footerGroups = [
  {
    title: "Clube",
    links: [
      { href: "/clube", label: "O Clube" },
      { href: "/historia", label: "História" },
      { href: "/elenco", label: "Elenco" },
    ],
  },
  {
    title: "Torcedor",
    links: [
      { href: "/noticias", label: "Notícias" },
      { href: "/ingressos", label: "Ingressos" },
      { href: "/socio", label: "Sócio" },
    ],
  },
  {
    title: "Parcerias",
    links: [
      { href: "/patrocinios", label: "Patrocínios" },
      { href: "mailto:fbcriograndensediretoria@gmail.com", label: "Contato" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-grid container">
        <div className="footer-identity">
          <div className="footer-brand">
            <Image
              src="/brand/escudo-riograndense.jpeg"
              alt="Escudo do Football Club Riograndense"
              width={1254}
              height={1254}
            />
            <div>
              <p>Football Club</p>
              <strong>Riograndense</strong>
            </div>
          </div>
          <p>Rio Grande · Rio Grande do Sul<br />Desde 1909</p>
        </div>

        {footerGroups.map((group) => (
          <nav aria-label={group.title} className="footer-nav-group" key={group.title}>
            <p>{group.title}</p>
            {group.links.map((item) => (
              item.href.startsWith("mailto:") ? (
                <a href={item.href} key={item.href}>{item.label}</a>
              ) : (
                <Link href={item.href} key={item.href}>{item.label}</Link>
              )
            ))}
          </nav>
        ))}

        <div className="footer-social-group">
          <p>Siga o Guri</p>
          <SocialLinks />
        </div>
      </div>

      <div className="footer-bottom container">
        <span>© 2026 Football Club Riograndense</span>
        <span>Rio Grande · Rio Grande do Sul</span>
        <a href="#top">Voltar ao topo ↑</a>
      </div>
    </footer>
  );
}
