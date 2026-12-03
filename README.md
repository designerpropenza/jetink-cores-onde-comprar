# Necessaire C.O.R.E.S Jetink — LP "Onde Comprar" (React SSG)

Landing page em **React SSG (Next.js `output: 'export'`)** construída com a mesma identidade visual da **JETINK C.O.R.E.S** (fundo preto `#070a0f`, acentos CMYK vibrantes, tipografia `Bricolage Grotesque` + `Instrument Sans` e as mesmas imagens oficiais).

## Estrutura (4 Dobras)

1. **Dobra 1 — Hero:** Selo dinâmico por região (`NECESSAIRE C.O.R.E.S JETINK` ou variação via `?regiao=sul` / `?uf=SP`), título, subtítulo, composição com a necessaire + 4 frascos CMYK + Taissa Ayala, CTA único (`Ver revendas participantes`) e microcopy.
2. **Dobra 2 — O que você leva:** 3 cards visuais (Kit de tintas Jetink, Necessaire C.O.R.E.S Jetink, Aulas gravadas), vídeo demonstração em fachada leve (YouTube Shorts), frase de fechamento e CTA.
3. **Dobra 3 — Como participar:** 3 passos numerados (01 Ciano, 02 Magenta, 03 Amarelo), aviso em destaque sobre revendas participantes e estoques, e CTA.
4. **Dobra 4 — Formulário + Lista Bloqueada → Lista Liberada (no mesmo lugar):**
   - **Antes do envio:** Formulário com exatamente 4 campos (`Nome`, `E-mail`, `Telefone (WhatsApp, com DDD)` com máscara e `Estado` com os 27 estados) + checkbox LGPD + preview desfocado e bloqueado (nenhuma revenda real é renderizada no HTML antes do envio).
   - **Depois do envio:** A lista de revendas é carregada sob demanda e exibida **no lugar do formulário** (sem redirecionar e sem criar 5ª dobra), filtrada pelo estado informado.
   - **Fallback automático:** Se o estado não tiver revenda participante, mostra as revendas dos **estados vizinhos** com o aviso da copy; se não houver nenhuma por perto, exibe o atendimento direto no WhatsApp `(21) 99715-2353`.
   - **Persistência:** Guarda o desbloqueio e o estado no `localStorage`, com link discreto **"Trocar de estado"**.
   - **Perguntas rápidas:** 3 itens recolhidos abaixo do card.

## Como rodar e gerar o build SSG estático

```bash
npm install
npm run dev      # ambiente de desenvolvimento
npm run build    # gera o site estático pré-renderizado em ./out
```

O diretório `out/` contém HTML, CSS, JS e imagens 100% estáticos prontos para subir em qualquer hospedagem (Hostinger, Vercel, Netlify, Cloudflare Pages).

## Como atualizar a lista de revendas (sem mexer no design)

### Opção 1 — Google Sheets publicado como CSV (recomendado para o time)
1. Crie uma planilha no Google Sheets com as colunas: `nome`, `cidade`, `uf`, `whatsapp`, `mapa_url` *(opcional)*.
2. Vá em **Arquivo → Compartilhar → Publicar na Web → Formato CSV** e copie a URL.
3. Defina a variável de ambiente no build:
   ```bash
   NEXT_PUBLIC_REVENDAS_CSV_URL="https://docs.google.com/spreadsheets/d/.../pub?output=csv"
   ```
   *(Ou injete `window.JETINK_REVENDAS_CSV_URL = '...'` antes da hidratação.)*

### Opção 2 — Editar `public/data/revendas.json`
Basta atualizar o arquivo `public/data/revendas.json` mantendo os campos `nome`, `cidade`, `uf`, `whatsapp` (e opcionalmente `mapaUrl`).

## Variáveis de ambiente opcionais (`.env.local`)

```bash
NEXT_PUBLIC_WEBHOOK_URL="https://script.google.com/macros/s/SEU_APP/exec"
NEXT_PUBLIC_REVENDAS_CSV_URL="https://docs.google.com/spreadsheets/d/.../pub?output=csv"
NEXT_PUBLIC_PRIVACY_URL="https://jetink.com.br/politica-de-privacidade"
NEXT_PUBLIC_GA4_ID="G-XXXXXXXXXX"
NEXT_PUBLIC_META_PIXEL_ID="000000000000000"
```

## Variação por Região (Público Frio)

Use parâmetros na URL para adaptar o selo do Hero automaticamente:
- `?regiao=sul` → `NECESSAIRE C.O.R.E.S JETINK NO SUL`
- `?regiao=sudeste` → `NECESSAIRE C.O.R.E.S JETINK NO SUDESTE`
- `?regiao=nordeste` → `NECESSAIRE C.O.R.E.S JETINK NO NORDESTE`
- `?uf=SP` → `NECESSAIRE C.O.R.E.S JETINK EM SÃO PAULO` (e já pré-seleciona `SP` no select, mantendo a lista bloqueada até o envio)

## Deploy Automático via GitHub Actions (Hostinger FTP)

O repositório já inclui `.github/workflows/deploy.yml`, que faz o build React SSG (`npm ci && npm run build`) e envia a pasta estática `./out/` automaticamente para a Hostinger a cada `push` na branch `main`.

### Como ativar:
1. No GitHub, acesse **Settings → Secrets and variables → Actions → New repository secret**.
2. Cadastre as credenciais FTP da Hostinger (mesmo padrão dos outros projetos):
   - `FTP_HOST` (ou `FTP_SERVER`)
   - `FTP_USER` (ou `FTP_USERNAME`)
   - `FTP_PASS` (ou `FTP_PASSWORD`)
   - *(Opcional)* `FTP_REMOTE_DIR` ou `FTP_DIR` (padrão: `/`)
3. *(Opcional)* Para conectar a planilha/CRM/Pixels direto no build, adicione também em **Variables/Secrets**: `NEXT_PUBLIC_REVENDAS_CSV_URL`, `NEXT_PUBLIC_WEBHOOK_URL`, `NEXT_PUBLIC_PRIVACY_URL`, `NEXT_PUBLIC_GA4_ID`, `NEXT_PUBLIC_META_PIXEL_ID`.
