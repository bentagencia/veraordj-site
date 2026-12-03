import type { Metadata } from "next";
import { LINKS } from "@/content/site";
import PageHero from "@/components/PageHero";
import RevealText from "@/components/RevealText";
import Reveal from "@/components/Reveal";
import Parallax from "@/components/Parallax";
import { SolMark } from "@/components/brand/Marks";

export const metadata: Metadata = { title: "Nós", description: "A trajetória da RdJ, marca carioca de encontros desde 2022." };

const trajetoria = [
  { ano: "2022", t: "Primeiro Verão RdJ", d: "A festa noturna que deu origem à marca e virou o nosso carro-chefe." },
  { ano: "Esquenta", t: "Da areia para a Ilha", d: "O Esquenta RdJ nasceu na praia, rodou duas edições na areia e seguiu para a Ilha Itanhangá." },
  { ano: "Inverno", t: "Fora de Época", d: "A edição de inverno do Verão RdJ, para o calor carioca seguir o ano inteiro." },
  { ano: "2027", t: "Nova temporada", d: "Nova identidade, Esquenta RdJ em 09.01 e Verão RdJ em 16.01, agora com 12h de open bar premium." },
];

export default function NosPage() {
  return (
    <>
      <PageHero
        eyebrow="Nós"
        title="Uma marca carioca"
        italic="de encontros."
        intro="Usamos o entretenimento como ponte para conexões reais, através do lifestyle carioca. A RdJ começou numa festa de verão e hoje cresce em várias frentes, sempre com o Rio como cenário."
        tone="sky"
        image="/media/folhas-ceu.webp"
      />

      <section className="section">
        <div className="wrap split">
          <p className="eyebrow"><SolMark className="eyebrow__sol" />Manifesto</p>
          <div>
            <RevealText as="p" className="display-serif" text="No Rio, o sol é só o começo." italic={[6, 7]} />
            <Reveal>
              <p className="body-l mt">
                Os encontros se estendem, os planos mudam e o dia encontra sempre um jeito de continuar. Quando a luz baixa,
                muda o ritmo, não a vontade de estar junto. O Verão RdJ celebra tudo o que acontece depois: novas histórias,
                novas conexões e a energia de uma cidade que sabe aproveitar cada momento.
              </p>
              <p className="sign mt">RdJ. <em>Do sol em diante.</em></p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--sand">
        <div className="wrap">
          <p className="eyebrow"><SolMark className="eyebrow__sol" />Trajetória</p>
          <ol className="timeline">
            {trajetoria.map((i, k) => (
              <Reveal as="li" key={i.t} className="timeline__item" delay={k * 0.06}>
                <span className="timeline__ano">{i.ano}</span>
                <span className="timeline__t">{i.t}</span>
                <span className="timeline__d">{i.d}</span>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="wrap split split--img">
          <Reveal className="shape shape--arch split__img">
            <Parallax src="/media/fotos/esquenta-cafe.webp" alt="Café da manhã do Esquenta RdJ" />
          </Reveal>
          <div>
            <p className="eyebrow"><SolMark className="eyebrow__sol" />Onde queremos chegar</p>
            <RevealText as="h2" className="display-serif" text="Ser a marca do verão carioca o ano inteiro." italic={[6, 7, 8]} />
            <Reveal>
              <p className="body-l mt">
                Temporada de eventos, loja própria, manhãs wellness, ativação de marcas e uma comunidade que se encontra
                dentro e fora da festa. Tudo com a mesma assinatura: imagens reais, gente real e a beleza natural do Rio.
              </p>
              <ul className="tags mt">
                <li>Solar</li>
                <li>Divertida</li>
                <li>Sofisticada</li>
                <li>Elegante</li>
              </ul>
              <a href={LINKS.zig} target="_blank" rel="noopener" className="link-arrow mt">Viver a temporada 2027</a>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
