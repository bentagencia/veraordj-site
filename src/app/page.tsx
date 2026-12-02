import Hero from "@/components/home/Hero";
import {
  Manifesto,
  Encontros,
  Frentes,
  Temporada,
  Numeros,
  Filme,
  LojaPreview,
  PartnersPreview,
  Comunidade,
  Fechamento,
} from "@/components/home/Sections";

export default function Home() {
  return (
    <>
      <Hero />
      <Manifesto />
      <Encontros />
      <Frentes />
      <Temporada />
      <Numeros />
      <Filme />
      <LojaPreview />
      <PartnersPreview />
      <Comunidade />
      <Fechamento />
    </>
  );
}
