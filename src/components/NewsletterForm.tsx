"use client";

import { useState } from "react";

// TODO(integração): enviar para a base (RD Station, HubSpot ou planilha via webhook).
// Por enquanto valida e confirma no front.
export default function NewsletterForm() {
  const [sent, setSent] = useState(false);
  if (sent) {
    return <p className="news__ok">Pronto. Você vai saber de tudo primeiro. 🧡</p>;
  }
  return (
    <form
      className="news"
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
    >
      <label className="sr-only" htmlFor="news-contato">E-mail ou WhatsApp</label>
      <input id="news-contato" name="contato" required placeholder="E-mail ou WhatsApp" autoComplete="email" />
      <button type="submit" className="btn btn--sun">Quero receber</button>
    </form>
  );
}
