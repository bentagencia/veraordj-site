import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { SolMark } from "@/components/brand/Marks";
import { LINKS, TEMPORADA } from "@/content/site";

export const metadata: Metadata = { title: "Passaportes & Tickets", description: "Esquenta RdJ 09.01 e Verão RdJ 16.01. Passaporte e ingressos avulsos na Zig Tickets." };

const faq = [
  { q: "Qual a diferença entre passaporte e ingresso avulso?", a: "O passaporte dá acesso aos dois encontros da temporada, Esquenta RdJ e Verão RdJ. O ingresso avulso vale para um encontro." },
  { q: "Onde compro?", a: "Todas as vendas acontecem na Zig Tickets, pelo link oficial desta página." },
  { q: "O preço muda?", a: "Sim. Os lotes viram conforme o ritmo de vendas, então quem compra antes paga menos." },
  { q: "O que está incluso no Verão RdJ?", a: "12h de open bar premium, das 16h às 04h, em 16.01." },
];

export default function PassaportesPage() {
  return (
    <>
      <PageHero
        eyebrow={`Temporada ${TEMPORADA.ano}`}
        title="Dois encontros,"
        italic="uma única temporada."
        intro="Esquenta RdJ em 09.01 e Verão RdJ em 16.01. Escolha o passaporte para viver os dois ou o ingresso avulso para um deles."
        tone="sky"
        image="/media/mar.webp"
      />

      <section className="section">
        <div className="wrap">
          <div className="agenda">
            {TEMPORADA.eventos.map((e, i) => (
              <Reveal key={e.slug} className="agenda__row" delay={i * 0.08}>
                <span className="agenda__date">{e.data}</span>
                <div className="agenda__info">
                  <h2 className="agenda__name">{e.nome}</h2>
                  <p>{e.slug === "verao" ? "12h de open bar premium · 16h às 04h" : "Wellness • Café da manhã • Open bar"}</p>
                </div>
                <a href={LINKS.zig} target="_blank" rel="noopener" className="btn btn--grena">Ingressos</a>
              </Reveal>
            ))}
            <Reveal className="agenda__row agenda__row--soon">
              <span className="agenda__date">Inverno</span>
              <div className="agenda__info">
                <h2 className="agenda__name">Verão RdJ Fora de Época</h2>
                <p>Data anunciada em breve</p>
              </div>
              <span className="btn btn--ghost" aria-disabled="true">Em breve</span>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--grena" data-theme="dark">
        <div className="wrap passport-big">
          <SolMark className="passport-big__sol spin" />
          <h2 className="display-serif">Passaporte <em>RdJ</em></h2>
          <p className="body-l">Esquenta RdJ e Verão RdJ em um só ingresso. Do sol em diante, deixa com a gente.</p>
          <a href={LINKS.zig} target="_blank" rel="noopener" className="btn btn--cream">Garantir na Zig Tickets</a>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <p className="eyebrow"><SolMark className="eyebrow__sol" />Dúvidas</p>
          <div className="faq">
            {faq.map((f) => (
              <details key={f.q} className="faq__item">
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
