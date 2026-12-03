import type { Metadata } from "next";
import { Suspense } from "react";
import ContactForm from "@/components/ContactForm";
import PageHero from "@/components/PageHero";
import RevealText from "@/components/RevealText";
import Reveal from "@/components/Reveal";
import { SolMark } from "@/components/brand/Marks";

export const metadata: Metadata = { title: "Partners", description: "Ativação de marcas na temporada RdJ. Powered by BENT Agência." };

const formatos = [
  { t: "Manhã wellness", d: "Presença no Esquenta RdJ: aulas, café da manhã, espaço recovery e open bar." },
  { t: "Noite open bar", d: "Ativação nas 12h de open bar premium do Verão RdJ, do pôr do sol às 04h." },
  { t: "Conteúdo", d: "Sua marca na captação própria da RdJ, com embaixadores e cenários do Rio." },
  { t: "Co-branded", d: "Kits, produtos e edições especiais com a assinatura das duas marcas." },
];

const passos = [
  { t: "Conversa", d: "Entendemos o objetivo da sua marca para a temporada." },
  { t: "Proposta", d: "Desenhamos a ativação, as entregas e os indicadores." },
  { t: "Experiência", d: "Executamos junto, dentro do evento e nos canais da RdJ." },
  { t: "Relatório", d: "Você recebe resultados com números de alcance, presença e conteúdo." },
];

export default function PartnersPage() {
  return (
    <>
      <PageHero
        eyebrow="Partners"
        title="Sua marca dentro do"
        italic="verão carioca."
        intro="A RdJ conecta marcas a um público de 20 a 28 anos que vive o Rio de dia e de noite. Ativações pensadas dentro da experiência, com a operação da BENT Agência."
        tone="grena"
      />

      <section className="section">
        <div className="wrap">
          <div className="split">
            <p className="eyebrow"><SolMark className="eyebrow__sol" />Formatos</p>
            <RevealText as="h2" className="display-serif" text="Do café da manhã ao fim da noite." italic={[5, 6, 7]} />
          </div>
          <div className="atividades">
            {formatos.map((f, i) => (
              <Reveal key={f.t} className="atividade" delay={(i % 2) * 0.06}>
                <span className="atividade__n">0{i + 1}</span>
                <span className="atividade__t">{f.t}</span>
                <span className="atividade__d">{f.d}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--sand">
        <div className="wrap">
          <p className="eyebrow"><SolMark className="eyebrow__sol" />Quem já esteve com a gente</p>
          {/* TODO(Marco): logos e cases reais de patrocinadores e entregas anteriores */}
          <div className="logos">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="logos__slot">Logo partner</div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <p className="eyebrow"><SolMark className="eyebrow__sol" />Como ser partner</p>
          <ol className="steps">
            {passos.map((p, i) => (
              <Reveal as="li" key={p.t} className="step" delay={i * 0.06}>
                <span className="step__n">0{i + 1}</span>
                <span className="step__t">{p.t}</span>
                <span className="step__d">{p.d}</span>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--sand" id="proposta">
        <div className="wrap contato__grid">
          <div>
            <p className="eyebrow"><SolMark className="eyebrow__sol" />Powered by BENT Agência</p>
            <h2 className="display-serif">Vamos desenhar a <em>sua temporada?</em></h2>
            <p className="body-l mt">Conte sobre a sua marca. O comercial retorna em até dois dias úteis com formatos e valores.</p>
          </div>
          <Suspense fallback={null}>
            <ContactForm fixo="partner" />
          </Suspense>
        </div>
      </section>
    </>
  );
}
