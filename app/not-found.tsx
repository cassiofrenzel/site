import { SiteLink as Link } from "@/components/SiteLink";

export default function NotFound() {
  return (
    <main id="conteudo" className="not-found">
      <div className="not-found-ring" aria-hidden="true" />
      <div className="container" data-reveal>
        <p className="eyebrow">Erro 404</p>
        <h1>Página fora<br /><span>de campo.</span></h1>
        <p>O conteúdo que você procura não foi encontrado.</p>
        <Link className="button" href="/">Voltar ao início <span aria-hidden="true">↗</span></Link>
      </div>
    </main>
  );
}
