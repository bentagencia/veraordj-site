"use client";

import { useState } from "react";
import { formToLead, sendLead } from "@/lib/submit";

// Lista de relacionamento da Home e da Loja: nome + e-mail + WhatsApp.
export default function NewsletterForm({ origem = "Newsletter" }: { origem?: string }) {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");

  if (state === "sent") {
    return <p className="news__ok">Pronto. Você está na lista do universo RdJ. 🧡</p>;
  }

  return (
    <form
      className="news"
      onSubmit={async (e) => {
        e.preventDefault();
        setState("sending");
        try {
          await sendLead(origem, formToLead(e.currentTarget));
          setState("sent");
        } catch {
          setState("error");
        }
      }}
    >
      <label className="news__field">
        <span className="sr-only">Nome</span>
        <input name="nome" required placeholder="Nome" autoComplete="name" />
      </label>
      <label className="news__field">
        <span className="sr-only">E-mail</span>
        <input name="email" type="email" required placeholder="E-mail" autoComplete="email" />
      </label>
      <label className="news__field">
        <span className="sr-only">WhatsApp</span>
        <input name="whatsapp" type="tel" required placeholder="WhatsApp" autoComplete="tel" inputMode="tel" />
      </label>
      <button type="submit" className="btn btn--sun" disabled={state === "sending"}>
        {state === "sending" ? "Enviando" : "Quero receber"}
      </button>
      {state === "error" && <p className="news__err">Não conseguimos enviar agora. Tente de novo em instantes.</p>}
    </form>
  );
}
