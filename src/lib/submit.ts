import { FORM_ENDPOINT } from "@/content/site";

export type Lead = Record<string, string>;

// Envia uma linha para a planilha via Apps Script (Web App).
// O Apps Script não devolve CORS, então usamos no-cors e tratamos o envio como entregue.
export async function sendLead(origem: string, data: Lead) {
  const payload = new URLSearchParams({
    origem,
    pagina: typeof window !== "undefined" ? window.location.pathname : "",
    ...data,
  });
  if (!FORM_ENDPOINT) {
    console.info("[RdJ] FORM_ENDPOINT vazio. Lead não enviado:", Object.fromEntries(payload));
    return;
  }
  await fetch(FORM_ENDPOINT, { method: "POST", mode: "no-cors", body: payload });
}

export function formToLead(form: HTMLFormElement): Lead {
  const fd = new FormData(form);
  const out: Lead = {};
  fd.forEach((v, k) => {
    if (typeof v === "string" && v.trim()) out[k] = v.trim();
  });
  return out;
}
