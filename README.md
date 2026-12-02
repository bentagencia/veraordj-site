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

## Deploy (Vercel + domínio no Squarespace)

1. Importar este repositório na Vercel (conta da BENT). Framework: Next.js. Sem variáveis de ambiente por enquanto.
2. Em Vercel > Settings > Domains, adicionar `veraordj.com` e `www.veraordj.com`.
3. No Squarespace > Domínios > `veraordj.com` > DNS, criar:
   - `A` · host `@` · valor `76.76.21.21`
   - `CNAME` · host `www` · valor `cname.vercel-dns.com`
   - Remover os registros padrão do Squarespace que apontam `@` e `www` para o site deles.
   - Manter os registros `MX`/`TXT` do Google Workspace (e-mail continua funcionando).
4. Cada push na `main` publica automaticamente.

## Pendências de conteúdo (TODO no código)

- Link oficial do evento na Zig Tickets, @ do Instagram e TikTok, número do WhatsApp comercial
- Banco de fotos da captação própria (2022 em diante) para substituir os recortes do teaser
- SVG original da marca redonda RDJ e do grafismo do sol (Vallx). Os atuais foram vetorizados das peças
- Arquivo licenciado da Quadrat Grotesk e da Hardcover Var (hoje: Krona One e Newsreader como substitutas)
- Produtos reais da Loja (nome, preço, fotos, checkout)
- Logos e cases de partners
- Integração dos formulários (newsletter e contato) com o CRM
