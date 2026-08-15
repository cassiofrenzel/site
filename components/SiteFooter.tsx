import Image from "next/image";
import Link from "next/link";

const footerLinks = [
  { href: "/clube", label: "O Clube" },
  { href: "/historia", label: "Nossa História" },
  { href: "/noticias", label: "Notícias" },
  { href: "/estadio", label: "Estádio" },
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-top container">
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
        <p className="footer-statement">
          Vermelho escarlate.<br />Amarelo ouro.<br />Desde 1909.
        </p>
      </div>

      <div className="footer-links container">
        <nav aria-label="Navegação do rodapé">
          {footerLinks.map((item) => (
            <Link href={item.href} key={item.href}>{item.label}</Link>
          ))}
        </nav>
        <div className="social-placeholder">
          <span>Redes oficiais</span>
          <small>Links serão incluídos após validação do clube.</small>
        </div>
      </div>

      <div className="footer-bottom container">
        <span>© {new Date().getFullYear()} FBC Riograndense</span>
        <span>Rio Grande · Rio Grande do Sul</span>
        <a href="#top">Voltar ao topo ↑</a>
      </div>
    </footer>
  );
}
