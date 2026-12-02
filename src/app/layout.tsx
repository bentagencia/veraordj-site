import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Loader from "@/components/Loader";

// Serifa principal do sistema (substituta oficial da Hardcover Var)
const serif = localFont({
  src: [
    { path: "../fonts/newsreader-latin-opsz-normal.woff2", style: "normal", weight: "200 800" },
    { path: "../fonts/newsreader-latin-opsz-italic.woff2", style: "italic", weight: "200 800" },
  ],
  variable: "--font-serif",
  display: "swap",
});

// Display larga (substituta provisória da Quadrat Grotesk até recebermos o arquivo licenciado)
const display = localFont({
  src: "../fonts/krona-one-latin-400-normal.woff2",
  weight: "400",
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://veraordj.com"),
  title: {
    default: "RdJ · Do sol em diante",
    template: "%s · RdJ",
  },
  description:
    "RdJ é uma marca carioca de encontros. Temporada 2027 com Esquenta RdJ em 09.01 e Verão RdJ em 16.01, loja, wellness e parcerias.",
  openGraph: {
    title: "RdJ · Do sol em diante",
    description: "O melhor verão da sua vida. Esquenta RdJ 09.01 e Verão RdJ 16.01.",
    url: "https://veraordj.com",
    siteName: "RdJ",
    locale: "pt_BR",
    type: "website",
    images: ["/media/folhas-ceu.webp"],
  },
};

export const viewport: Viewport = {
  themeColor: "#fff7f0",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${serif.variable} ${display.variable}`}>
      <body>
        <Loader />
        <SmoothScroll />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
