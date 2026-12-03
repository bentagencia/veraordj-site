import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import RevealText from "@/components/RevealText";
import Reveal from "@/components/Reveal";
import Parallax from "@/components/Parallax";
import { SolMark } from "@/components/brand/Marks";
import { LINKS } from "@/content/site";

export const metadata: Metadata = { title: "Wellness", description: "Esquenta RdJ, a manhã wellness da temporada RdJ 2027, em 09.01." };

const atividades = [
  { t: "Yoga com pets", d: "Prática ao ar livre ao lado de pets disponíveis para adoção." },
  { t: "Treino funcional", d: "Movimento em grupo para acordar o corpo e começar o dia junto." },
  { t: "Aula de desenho", d: "Uma pausa criativa com papel, cor e paisagem." },
  { t: "Espaço recovery", d: "Recuperação e descanso entre uma atividade e outra." },
  { t: "Café da manhã completo", d: "Mesa farta para quem chega cedo e fica até o fim." },
  { t: "Open bar e DJ", d: "A manhã ganha trilha e brinde quando o sol sobe." },
];

export default function WellnessPage() {
  return (
    <>
      <PageHero
        eyebrow="Mundo Wellness RdJ"
        title="Nossa manhã"
        italic="começa cedo."
        intro="O Esquenta RdJ abre a temporada de dia, com movimento, cuidado e boa mesa. Uma semana antes do Verão RdJ, em 09.01."
        tone="verde"
        image="/media/fotos/esquenta-funcional-wide.webp"
      />
      <section className="section">
        <div className="wrap">
          <div className="split">
            <p className="eyebrow"><SolMark className="eyebrow__sol" />Esquenta RdJ · 09.01</p>
            <RevealText as="h2" className="display-serif" text="Wellness. Café da manhã. Open bar. Boa companhia." italic={[0]} />
          </div>
          <div className="atividades">
            {atividades.map((a, i) => (
              <Reveal key={a.t} className="atividade" delay={(i % 3) * 0.06}>
                <span className="atividade__n">0{i + 1}</span>
                <span className="atividade__t">{a.t}</span>
                <span className="atividade__d">{a.d}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="section section--sand">
        <div className="wrap split split--img">
          <Reveal className="shape shape--circle split__img">
            <Parallax src="/media/fotos/esquenta-yoga-pet.webp" alt="Yoga com pet para adoção no Esquenta RdJ" />
          </Reveal>
          <div>
            <h2 className="display-serif">Garanta sua <em>manhã.</em></h2>
            <p className="body-l mt">Ingresso avulso para o Esquenta RdJ ou passaporte com Esquenta e Verão RdJ. Vendas na Zig Tickets.</p>
            <div className="btn-row mt">
              <a href={LINKS.zig} target="_blank" rel="noopener" className="btn btn--sun">Comprar na Zig Tickets</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
