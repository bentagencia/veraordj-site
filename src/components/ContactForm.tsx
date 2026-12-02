"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";

const ASSUNTOS = [
  { v: "embaixador", l: "Quero ser embaixador" },
  { v: "partner", l: "Quero patrocinar ou ser partner" },
  { v: "evento", l: "Quero levar a RdJ para o meu evento" },
  { v: "aniversario", l: "Aniversário ou grupo" },
  { v: "imprensa", l: "Imprensa" },
  { v: "outro", l: "Outro assunto" },
];

// TODO(integração): enviar para o CRM/planilha via webhook. Cada assunto roteia para um responsável.
export default function ContactForm() {
  const params = useSearchParams();
  const inicial = ASSUNTOS.some((a) => a.v === params.get("assunto")) ? (params.get("assunto") as string) : "embaixador";
  const [assunto, setAssunto] = useState(inicial);
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="form-ok">
        <p className="display-serif">Recebido. <em>Obrigado.</em></p>
        <p className="body-l">Nosso time responde em até dois dias úteis.</p>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
      <fieldset className="form__chips">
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
        <label className="field"><span>WhatsApp</span><input name="whatsapp" type="tel" autoComplete="tel" /></label>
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
      <button type="submit" className="btn btn--grena">Enviar</button>
    </form>
  );
}
