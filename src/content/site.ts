// Fonte única de conteúdo e links do site RdJ.
// Tudo que muda com frequência (datas, links de venda, produtos) fica aqui.

export const LINKS = {
  zig: "https://zig.tickets/evento/rdj?cupom=RDJ",
  instagram: "https://www.instagram.com/verao.rdj/",
  tiktok: "https://www.tiktok.com/@veraordj",
  whatsapp: "https://wa.me/5521923686458",
  telefone: "+55 21 92368-6458",
  bent: "https://www.instagram.com/",
  email: "contato@veraordj.com",
};

// Endereço do Apps Script publicado na planilha "Formulário Site RDJ Oficial 2027".
// Passo a passo em apps-script/README.md. Vazio = formulário só confirma na tela.
export const FORM_ENDPOINT =
  process.env.NEXT_PUBLIC_FORM_ENDPOINT ||
  "https://script.google.com/macros/s/AKfycbwberkBql7WvyBA_Aby8DN7Yj7F-2SJM9jU0lhzEZ1i5VRoWhXCSPH0dROyTCFRwuCo5A/exec";

// Fotos aprovadas (Esquenta RdJ, G2 Films) para a tira rolante da Home
export const FOTOS = [
  { src: "/media/fotos/esquenta-funcional.webp", alt: "Aula de funcional no Esquenta RdJ" },
  { src: "/media/fotos/esquenta-buffet.webp", alt: "Café da manhã do Esquenta RdJ" },
  { src: "/media/fotos/esquenta-yoga-pet.webp", alt: "Yoga com pet para adoção" },
  { src: "/media/fotos/esquenta-cold-brew.webp", alt: "Brinde de cold brew ao sol" },
  { src: "/media/fotos/esquenta-cafe.webp", alt: "Café da manhã com frutas" },
  { src: "/media/fotos/esquenta-selfie.webp", alt: "Selfie na manhã wellness" },
  { src: "/media/fotos/esquenta-drinks.webp", alt: "Drinks servidos no gramado" },
  { src: "/media/fotos/esquenta-pet.webp", alt: "Pets para adoção no Esquenta RdJ" },
];

export const NAV = [
  { label: "Nós", href: "/nos" },
  { label: "Loja RdJ", href: "/lojardj" },
  { label: "Wellness", href: "/wellness" },
  { label: "Partners", href: "/partners" },
  { label: "Contato", href: "/contato" },
];

export const TEMPORADA = {
  ano: "2027",
  eventos: [
    {
      slug: "esquenta",
      nome: "Esquenta RdJ",
      data: "09.01",
      horario: "Manhã",
      chamada: "Nossa manhã com:",
      itens: ["Wellness", "Café da manhã", "Open bar"],
      linha: "Manhã wellness",
    },
    {
      slug: "verao",
      nome: "Verão RdJ",
      data: "16.01",
      horario: "16h às 04h",
      chamada: "12h de open bar premium",
      itens: ["Pôr do sol", "Open bar premium", "Momentos memoráveis"],
      linha: "12h de open bar",
    },
  ],
};

export const FRENTES = [
  {
    n: "01",
    nome: "Temporada",
    href: "https://zig.tickets/evento/rdj?cupom=RDJ",
    texto:
      "Esquenta & Verão RdJ ao longo do ano de 2027.",
  },
  {
    n: "02",
    nome: "Loja",
    href: "/lojardj",
    texto:
      "Camisas, bonés, cangas e bolsas. Peças pensadas para a areia, esportes e noite.",
  },
  {
    n: "03",
    nome: "Wellness",
    href: "/wellness",
    texto:
      "Yoga com pets para adoção, treino funcional, aula de desenho, espaço recovery e café da manhã completo.",
  },
  {
    n: "04",
    nome: "Partners",
    href: "/partners",
    texto:
      "Marcas que querem estar onde o verão carioca acontece, com ativações desenhadas dentro da experiência.",
  },
];

// TODO(Marco): substituir pelos produtos reais (nome, preço, fotos, link de compra)
export const PRODUTOS = [
  { nome: "Camisa RdJ", categoria: "Vestuário", cor: "laranja" },
  { nome: "Canga Sol", categoria: "Praia", cor: "verde" },
  { nome: "Boné RdJ", categoria: "Acessórios", cor: "grena" },
  { nome: "Bolsa de praia", categoria: "Acessórios", cor: "amarelo" },
];
