# Formulários do site → planilha

Planilha: **Formulário Site RDJ Oficial 2027** (Drive da BENT).

1. Abra a planilha e vá em **Extensões > Apps Script**.
2. Apague o conteúdo do editor e cole o arquivo `Code.gs` desta pasta. Salve.
3. Clique em **Implantar > Nova implantação**, tipo **App da Web**.
   - Executar como: **Eu** (contato@agbent.com)
   - Quem pode acessar: **Qualquer pessoa**
4. Autorize o acesso quando o Google pedir e copie a **URL do app da Web** (termina em `/exec`).
5. Na Vercel, em Settings > Environment Variables, crie `NEXT_PUBLIC_FORM_ENDPOINT` com essa URL e faça um novo deploy.

A primeira linha da planilha é criada sozinha no primeiro envio, com as colunas:
Data, Origem, Assunto, Nome, E-mail, WhatsApp, Instagram, Empresa, Segmento / Data e público, Evento RdJ, Tamanho do grupo, Mensagem, Página.

A coluna **Origem** diz de onde veio o lead (Newsletter Home, Newsletter Loja, Contato, Partners) e a coluna **Assunto** separa embaixador, partner, evento, aniversário, imprensa e outros, para filtrar por responsável.
