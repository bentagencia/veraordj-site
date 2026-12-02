// Fonte única de conteúdo e links do site RdJ.
// Tudo que muda com frequência (datas, links de venda, produtos) fica aqui.

export const LINKS = {
  // TODO(Marco): colar o link oficial do evento na Zig Tickets
  zig: "https://zig.tickets/",
  // TODO(Marco): confirmar @ oficial
  instagram: "https://www.instagram.com/",
  tiktok: "https://www.tiktok.com/",
  // TODO(Marco): número do WhatsApp comercial no formato 55DDDNUMERO
  whatsapp: "https://wa.me/",
  bent: "https://www.instagram.com/",
  email: "contato@veraordj.com",
};

export const NAV = [
  { label: "Nós", href: "/nos/" },
  { label: "Loja RdJ", href: "/loja/" },
  { label: "Wellness", href: "/wellness/" },
  { label: "Passaportes & Tickets", href: "/passaportes/" },
  { label: "Partners", href: "/partners/" },
  { label: "Contato", href: "/contato/" },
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
    href: "/passaportes/",
    texto:
      "Esquenta, Verão RdJ e Fora de Época. Três encontros que atravessam o ano com o Rio como cenário.",
  },
  {
    n: "02",
    nome: "Loja",
    href: "/loja/",
    texto:
      "Camisas, cangas, bonés, bolsas e garrafas. Peças pensadas para a areia, para a cidade e para o próximo encontro.",
  },
  {
    n: "03",
    nome: "Wellness",
    href: "/wellness/",
    texto:
      "Yoga com pets para adoção, treino funcional, aula de desenho, espaço recovery e café da manhã completo.",
  },
  {
    n: "04",
    nome: "Partners",
    href: "/partners/",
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
  { nome: "Garrafa RdJ", categoria: "Wellness", cor: "creme" },
];
