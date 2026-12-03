# veraordj.com

Site oficial da RdJ. Next.js 15 (App Router) + GSAP ScrollTrigger + Lenis, exportado como site estático.

## Rodar local

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # gera /out (site estático)
```

## Estrutura

| Caminho | O que é |
| --- | --- |
| `src/content/site.ts` | Links (Zig, Instagram, WhatsApp), menu, datas da temporada, frentes e produtos. Quase toda atualização de conteúdo acontece aqui. |
| `src/app/*/page.tsx` | Páginas: Home, Nós, Loja RdJ, Wellness, Passaportes & Tickets, Partners, Contato |
| `src/components/home/` | Seções da Home (hero cinematográfico, manifesto, frentes, temporada, filme, loja, partners, comunidade) |
| `src/components/brand/Marks.tsx` | Marca redonda RDJ e grafismo do sol em SVG |
| `src/app/globals.css` | Design tokens da paleta Vallx e todo o estilo |
| `public/media/` | Fotos e teaser otimizados para web |

## Deploy (GitHub Pages + domínio no Squarespace)

Mesmo modelo do djcereja.com. Cada push na `main` roda `.github/workflows/deploy.yml`, gera o site estático e publica no GitHub Pages.

1. No repositório: Settings > Pages > Source: **GitHub Actions**.
2. Em Settings > Pages > Custom domain: `veraordj.com` e marcar **Enforce HTTPS** quando liberar.
3. No Squarespace > Domínios > `veraordj.com` > DNS:
   - 4 registros `A` no host `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `CNAME` no host `www` apontando para `bentagencia.github.io`
   - Remover os registros padrão do Squarespace em `@` e `www`. Manter `MX`/`TXT` do Google Workspace.

GitHub Pages em repositório privado exige o plano GitHub Pro na conta. Com o plano gratuito, o repositório precisa ser público.

## Pendências de conteúdo (TODO no código)

- Número do WhatsApp comercial
- Banco de fotos da captação própria (2022 em diante) para substituir os recortes do teaser
- SVG original da marca redonda RDJ e do grafismo do sol (Vallx). Os atuais foram vetorizados das peças
- Hardcover Var é Adobe Fonts: precisa de um projeto web no Adobe Fonts (kit) para entrar no site. Hoje Newsreader substitui
- Produtos reais da Loja (nome, preço, fotos, checkout)
- Logos e cases de partners
- Publicar o Apps Script da planilha e preencher NEXT_PUBLIC_FORM_ENDPOINT (ver apps-script/README.md)
