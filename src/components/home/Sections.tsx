import Link from "next/link";
import RevealText from "../RevealText";
import Reveal from "../Reveal";
import Parallax from "../Parallax";
import Arrow from "../Arrow";
import NewsletterForm from "../NewsletterForm";
import PhotoStrip from "../PhotoStrip";
import { SolMark, RdjMark } from "../brand/Marks";
import { FRENTES, LINKS, PRODUTOS, TEMPORADA } from "@/content/site";

export function Manifesto() {
  return (
    <section className="manifesto section">
      <div className="wrap manifesto__grid">
        <p className="eyebrow manifesto__eyebrow">
          <SolMark className="eyebrow__sol" />
          Manifesto
        </p>
        <RevealText
          as="h2"
          className="manifesto__lead"
          text="No Rio, o sol é só o começo. Sempre foi sobre encontros, memórias e conexão."
          italic={[11, 12, 13, 14]}
        />
        <div className="manifesto__side">
          <SolMark className="manifesto__sol spin" />
          <Reveal>
            <p className="body-l">
              Depois que a luz do sol aparece, o ritmo muda, mas a vontade de estar junto não. A RdJ celebra tudo isso:
              novas histórias e a energia de uma cidade que sabe aproveitar cada momento.
            </p>
            <Link href="/nos" className="link-arrow">
              Nossa história
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Encontros() {
  return (
    <section className="encontros section">
      <div className="wrap">
        <RevealText
          as="h2"
          className="display-serif encontros__title"
          text="Nosso lifestyle."
          italic={[1]}
        />
      </div>
      <PhotoStrip />
      <div className="wrap">
        <div className="encontros__foot">
          <Reveal>
            <p className="body-l">
              Desde 2022 a RdJ registra o verão carioca com captação própria: a areia, a Lagoa, o pôr do sol e as
              pessoas que fazem cada temporada acontecer.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Frentes() {
  return (
    <section className="frentes section" data-theme="dark">
      <div className="wrap">
        <div className="frentes__head">
          <p className="eyebrow">
            <SolMark className="eyebrow__sol" />
            Hub nativo carioca
          </p>
          <RevealText
            as="h2"
            className="frentes__intro"
            text="Hoje a RdJ reúne temporada, loja, wellness e marcas parceiras em torno do mesmo lifestyle."
            start="top 80%"
            end="bottom 55%"
          />
        </div>
        <ol className="frentes__list">
          {FRENTES.map((f) => (
            <li key={f.n} className="frente">
              <Link
                href={f.href}
                className="frente__link"
                {...(f.href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}
              >
                <div className="frente__meta">
                  <span className="frente__n">{f.n}</span>
                  <p>{f.texto}</p>
                </div>
                <span className="frente__word">{f.nome}</span>
                <Arrow className="frente__go" />
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Temporada() {
  const [esquenta, verao] = TEMPORADA.eventos;
  const artes = [
    { ev: esquenta, src: "/media/arte-esquenta.webp", alt: "Arte Esquenta RdJ, 09 de janeiro, sábado", info: "Wellness • Café da manhã • Open bar" },
    { ev: verao, src: "/media/arte-verao.webp", alt: "Arte Verão RdJ, 16 de janeiro", info: "12h de open bar premium • 16h às 04h" },
  ];
  return (
    <section className="temporada section" id="temporada">
      <div className="wrap">
        <div className="temporada__head">
          <p className="eyebrow">
            <SolMark className="eyebrow__sol" />
            Temporada {TEMPORADA.ano}
          </p>
          <RevealText as="h2" className="display-serif" text="Dois encontros." italic={[1]} />
        </div>

        <div className="temporada__cards">
          {artes.map((a, i) => (
            <Reveal key={a.ev.slug} delay={i * 0.1}>
              <a href={LINKS.zig} target="_blank" rel="noopener" className="arte">
                <span className="arte__frame">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={a.src} alt={a.alt} loading="lazy" />
                </span>
                <span className="arte__info">
                  <span>{a.info}</span>
                  <span className="arte__cta">
                    Ingressos <Arrow className="arte__arrow" />
                  </span>
                </span>
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal className="passaporte">
          <div className="passaporte__text">
            <p className="passaporte__title">
              Passaporte <em>RdJ</em>
            </p>
            <p>Esquenta RdJ e Verão RdJ em um único ingresso. Ingresso avulso disponível para cada encontro.</p>
          </div>
          <div className="passaporte__cta">
            <a href={LINKS.zig} target="_blank" rel="noopener" className="btn btn--cream">
              Garantir meu passaporte
            </a>
            <span className="passaporte__zig">Vendas disponíveis na Zig Tickets</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Numeros() {
  const items = [
    { n: "2022", t: "Primeira edição do Verão RdJ" },
    { n: "09.01", t: "Esquenta RdJ, a manhã wellness da temporada" },
    { n: "16.01", t: "Verão RdJ, das 16h às 04h" },
    { n: "12h", t: "De open bar premium" },
  ];
  return (
    <section className="numeros">
      <div className="wrap numeros__grid">
        {items.map((i, k) => (
          <Reveal key={i.n} className="numero" delay={k * 0.06}>
            <span className="numero__n">{i.n}</span>
            <span className="numero__t">{i.t}</span>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function LojaPreview() {
  return (
    <section className="loja-prev section">
      <div className="wrap loja-prev__head">
        <div>
          <p className="eyebrow">
            <SolMark className="eyebrow__sol" />
            Loja RdJ
          </p>
          <RevealText as="h2" className="display-serif" text="O estilo de viver no verão." italic={[4, 5]} />
        </div>
        <Reveal className="loja-prev__aside">
          <p className="body-l">Camisas, bonés, cangas e bolsas. Peças pensadas para a areia, esportes e noite.</p>
          <Link href="/lojardj" className="link-arrow">
            Ver a loja
          </Link>
        </Reveal>
      </div>
      <div className="loja-prev__rail">
        {PRODUTOS.map((p, i) => (
          <Reveal key={p.nome} className={`produto produto--${p.cor}`} delay={i * 0.06}>
            <div className="produto__art">
              <SolMark className="produto__sol" />
              <span className="produto__badge">Drop 01 · Em breve</span>
            </div>
            <div className="produto__info">
              <span>{p.nome}</span>
              <span className="produto__cat">{p.categoria}</span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Filme() {
  return (
    <section className="filme section" data-theme="dark">
      <div className="wrap filme__grid">
        <Reveal className="filme__side">
          <p className="display-serif filme__quote">
            Nossa <em>(nova)</em> história de verão começou.
          </p>
        </Reveal>
        <Reveal className="filme__frame">
          <video src="/media/aftermovie.mp4" poster="/media/aftermovie-poster.jpg" autoPlay muted loop playsInline preload="metadata" />
        </Reveal>
        <Reveal className="filme__side filme__side--r" delay={0.1}>
          <p className="filme__local">
            <Arrow className="filme__arrow" />
            São Conrado, Lagoa & Leblon · Rio de Janeiro
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export function PartnersPreview() {
  return (
    <section className="partners-prev section">
      <div className="wrap partners-prev__grid">
        <div className="partners-prev__text">
          <p className="eyebrow">
            <SolMark className="eyebrow__sol" />
            Partners
          </p>
          <RevealText
            as="h2"
            className="display-serif partners-prev__title"
            text="Marcas que fazem parte da RDJ e vivem o nosso lifestyle."
            italic={[7, 8]}
          />
          <Reveal>
            <p className="body-l mt">Experiências e conexões que aproximam marcas das pessoas e da essência do verão carioca.</p>
            <ul className="checklist">
              <li>Ativações personalizadas.</li>
              <li>Presença no Esquenta RDJ e no Verão RDJ.</li>
              <li>Conteúdo e comunicação nos canais RDJ.</li>
              <li>Relacionamento com um público qualificado.</li>
            </ul>
            <div className="btn-row">
              <Link href="/partners" className="btn btn--grena">Quero ser partner</Link>
              <span className="powered">Powered by <strong>BENT Agência</strong></span>
            </div>
          </Reveal>
        </div>
        <Reveal className="partners-prev__img shape shape--arch">
          <Parallax src="/media/fotos/esquenta-drinks.webp" alt="Drinks servidos no gramado do Esquenta RdJ" />
        </Reveal>
      </div>
    </section>
  );
}

export function Comunidade() {
  const caminhos = [
    { t: "Seja embaixador(a)", d: "Para quem vive o nosso lifestyle e quer representar a marca.", q: "embaixador" },
    { t: "Comemorar com a RdJ", d: "Aniversários e grupos com condição especial na temporada.", q: "aniversario" },
    { t: "Leve a RDJ para o seu evento", d: "A experiência RdJ desenhada para o seu público e o seu espaço.", q: "evento" },
  ];
  return (
    <section className="comunidade section">
      <div className="wrap comunidade__head">
        <p className="eyebrow">
          <SolMark className="eyebrow__sol" />
          Faça parte
        </p>
      </div>
      <div className="wrap comunidade__grid">
        {caminhos.map((c, i) => (
          <Reveal key={c.q} delay={i * 0.08}>
            <Link href={`/contato?assunto=${c.q}`} className="caminho">
              <span className="caminho__n">0{i + 1}</span>
              <span className="caminho__t">{c.t}</span>
              <span className="caminho__d">{c.d}</span>
              <Arrow className="caminho__go" />
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Fechamento() {
  return (
    <section className="fechamento" data-theme="dark">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="fechamento__bg" src="/media/mar.webp" alt="" loading="lazy" />
      <div className="fechamento__inner">
        <RdjMark className="fechamento__mark" />
        <h2 className="fechamento__title">
          Do sol <em>em diante.</em>
        </h2>
        <p className="body-l">Receba antes de todo mundo as novidades, benefícios e convites exclusivos do universo RdJ.</p>
        <NewsletterForm origem="Newsletter Home" />
      </div>
    </section>
  );
}

