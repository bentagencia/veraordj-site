"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { formToLead, sendLead } from "@/lib/submit";

const ASSUNTOS = [
  { v: "embaixador", l: "Quero ser embaixador" },
  { v: "partner", l: "Quero patrocinar ou ser partner" },
  { v: "evento", l: "Quero levar a RdJ para o meu evento" },
  { v: "aniversario", l: "Aniversário ou grupo" },
  { v: "imprensa", l: "Imprensa" },
  { v: "outro", l: "Outro assunto" },
];

// Formulário completo, com campos que mudam por assunto. Cada envio vira uma linha na planilha.
export default function ContactForm({ fixo }: { fixo?: string }) {
  const params = useSearchParams();
  const q = fixo ?? params.get("assunto");
  const inicial = ASSUNTOS.some((a) => a.v === q) ? (q as string) : "embaixador";
  const [assunto, setAssunto] = useState(inicial);
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  if (sent) {
    return (
      <div className="form-ok">
        <p className="display-serif">Recebido. <em>Obrigado.</em></p>
        <p className="body-l">Nosso time responde em até dois dias úteis.</p>
      </div>
    );
  }

  return (
    <form
      className="form"
      onSubmit={async (e) => {
        e.preventDefault();
        setSending(true);
        const lead = formToLead(e.currentTarget);
        lead.assunto = ASSUNTOS.find((a) => a.v === assunto)?.l ?? assunto;
        try {
          await sendLead("Contato", lead);
        } finally {
          setSending(false);
          setSent(true);
        }
      }}
    >
      <fieldset className="form__chips" hidden={!!fixo}>
        <legend className="eyebrow">Sobre o que você quer falar?</legend>
        {ASSUNTOS.map((a) => (
          <label key={a.v} className={`chip ${assunto === a.v ? "is-on" : ""}`}>
            <input type="radio" name="assunto" value={a.v} checked={assunto === a.v} onChange={() => setAssunto(a.v)} />
            {a.l}
          </label>
        ))}
      </fieldset>

      <div className="form__row">
        <label className="field"><span>Nome</span><input name="nome" required autoComplete="name" /></label>
        <label className="field"><span>E-mail</span><input name="email" type="email" required autoComplete="email" /></label>
      </div>
      <div className="form__row">
        <label className="field"><span>WhatsApp</span><input name="whatsapp" type="tel" required autoComplete="tel" /></label>
        <label className="field"><span>Instagram</span><input name="instagram" placeholder="@" /></label>
      </div>

      {(assunto === "partner" || assunto === "evento") && (
        <div className="form__row">
          <label className="field"><span>Empresa</span><input name="empresa" /></label>
          <label className="field"><span>{assunto === "evento" ? "Data e público previsto" : "Segmento"}</span><input name="detalhe" /></label>
        </div>
      )}
      {assunto === "aniversario" && (
        <div className="form__row">
          <label className="field"><span>Evento</span>
            <select name="evento_rdj" defaultValue="verao">
              <option value="esquenta">Esquenta RdJ · 09.01</option>
              <option value="verao">Verão RdJ · 16.01</option>
              <option value="passaporte">Passaporte</option>
            </select>
          </label>
          <label className="field"><span>Tamanho do grupo</span><input name="grupo" type="number" min={2} /></label>
        </div>
      )}

      <label className="field"><span>Mensagem</span><textarea name="mensagem" rows={4} /></label>
      <button type="submit" className="btn btn--grena" disabled={sending}>{sending ? "Enviando" : "Enviar"}</button>
    </form>
  );
}
