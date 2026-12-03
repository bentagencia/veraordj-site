import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import NewsletterForm from "@/components/NewsletterForm";
import { SolMark } from "@/components/brand/Marks";
import { PRODUTOS } from "@/content/site";

export const metadata: Metadata = { title: "Loja RdJ", description: "Camisas, cangas, bonés, bolsas e garrafas da RdJ." };

export default function LojaPage() {
  return (
    <>
      <PageHero
        eyebrow="Loja RdJ"
        title="O verão"
        italic="fora da festa."
        intro="Camisas, bonés, cangas e bolsas com a assinatura RdJ. Peças pensadas para a areia, esportes e noite."
        tone="laranja"
      />
      <section className="section">
        <div className="wrap">
          <div className="shop-bar">
            <p className="eyebrow"><SolMark className="eyebrow__sol" />Drop 01</p>
            <p className="shop-bar__n">{PRODUTOS.length} peças</p>
          </div>
          <div className="shop-grid">
            {PRODUTOS.map((p, i) => (
              <Reveal key={p.nome} className={`produto produto--${p.cor}`} delay={(i % 3) * 0.06}>
                <div className="produto__art">
                  <SolMark className="produto__sol" />
                  <span className="produto__badge">Em breve</span>
                </div>
                <div className="produto__info">
                  <span>{p.nome}</span>
                  <span className="produto__cat">{p.categoria}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="section section--grena" data-theme="dark">
        <div className="wrap center-col">
          <h2 className="display-serif">Seja o primeiro a saber do <em>drop.</em></h2>
          <p className="body-l">Avisamos por e-mail ou WhatsApp quando as peças entrarem no ar.</p>
          <NewsletterForm origem="Newsletter Loja" />
        </div>
      </section>
    </>
  );
}
