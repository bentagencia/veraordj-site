import type { Metadata } from "next";
import { Suspense } from "react";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import { LINKS } from "@/content/site";

export const metadata: Metadata = { title: "Contato", description: "Embaixadores, partners, eventos e aniversários com a RdJ." };

export default function ContatoPage() {
  return (
    <>
      <PageHero
        eyebrow="Contato"
        title="Vamos"
        italic="nos encontrar."
        intro="Conte quem você é e o que tem em mente. Cada mensagem chega direto para o time responsável."
        tone="cream"
      />
      <section className="section contato">
        <div className="wrap contato__grid">
          <aside className="contato__aside">
            <p className="eyebrow">Atendimento direto</p>
            <ul>
              <li><a href={`mailto:${LINKS.email}`}>{LINKS.email}</a></li>
              {LINKS.whatsapp && <li><a href={LINKS.whatsapp} target="_blank" rel="noopener">WhatsApp</a></li>}
              <li><a href={LINKS.instagram} target="_blank" rel="noopener">Instagram</a></li>
            </ul>
          </aside>
          <Suspense fallback={null}>
            <ContactForm />
          </Suspense>
        </div>
      </section>
    </>
  );
}
