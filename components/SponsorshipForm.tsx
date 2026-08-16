"use client";

import type { FormEvent } from "react";

const sponsorshipEmail = "fbcriograndensediretoria@gmail.com";

export function SponsorshipForm() {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const data = new FormData(event.currentTarget);
    const value = (field: string) => String(data.get(field) ?? "").trim();
    const name = value("name");
    const company = value("company");
    const email = value("email");
    const phone = value("phone");
    const support = value("support");
    const message = value("message");

    const body = [
      "Olá,",
      "",
      `Meu nome é ${name} e represento ${company}.`,
      "",
      "Tenho interesse em conversar sobre possibilidades de patrocínio ou parceria com o Football Club Riograndense.",
      "",
      "Contato:",
      `E-mail: ${email}`,
      `Telefone: ${phone}`,
      "",
      "Como gostaria de apoiar o clube:",
      support,
      "",
      "Mensagem:",
      message || "—",
    ].join("\n");

    const subject = encodeURIComponent("Interesse em patrocinar o FBC Riograndense");
    window.location.href = `mailto:${sponsorshipEmail}?subject=${subject}&body=${encodeURIComponent(body)}`;
  };

  return (
    <form className="sponsorship-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <label>
          <span>Nome</span>
          <input autoComplete="name" name="name" required type="text" />
        </label>
        <label>
          <span>Empresa</span>
          <input autoComplete="organization" name="company" required type="text" />
        </label>
        <label>
          <span>E-mail</span>
          <input autoComplete="email" name="email" required type="email" />
        </label>
        <label>
          <span>WhatsApp / Telefone</span>
          <input autoComplete="tel" name="phone" required type="tel" />
        </label>
        <label className="form-span-two">
          <span>Como gostaria de apoiar o clube?</span>
          <input name="support" required type="text" />
        </label>
        <label className="form-span-two">
          <span>Mensagem</span>
          <textarea name="message" rows={5} />
        </label>
      </div>
      <label className="consent-field">
        <input name="consent" required type="checkbox" />
        <span>Autorizo o contato do Football Club Riograndense a respeito desta solicitação.</span>
      </label>
      <div className="form-submit-row">
        <p>Ao continuar, seu aplicativo de e-mail será aberto com a mensagem preenchida.</p>
        <button className="button" type="submit">
          Enviar interesse <span aria-hidden="true">→</span>
        </button>
      </div>
    </form>
  );
}
