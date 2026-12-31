# Modelo de Site para Barbearia

Aplicação web estática (SPA) configurável para barbearias, construída com **React 19**, **TypeScript**, **Tailwind CSS v4** e **Vite**. Marca, endereço, contatos, serviços, produtos e imagens são exemplos editáveis antes da apresentação ou publicação.

## Estrutura do Projeto

```text
bronx-barbershop/
├── deploy/
│   └── nginx.conf                 # Configuração Nginx para Docker/VPS
├── public/
│   ├── .htaccess                  # Rewrite SPA, cache e compressão (Apache/cPanel)
│   ├── _headers                   # Headers de segurança e cache (Cloudflare/Netlify)
│   ├── _redirects                 # Fallback SPA (Cloudflare Pages/Render/Netlify)
│   ├── favicon.svg                # Ícone da marca
│   ├── og-image.jpg               # Imagem para compartilhamento (Open Graph/Twitter)
│   ├── robots.txt                 # Diretivas para mecanismos de busca
│   └── site.webmanifest           # Metadados PWA
├── src/
│   ├── assets/images/             # Imagens otimizadas em WebP + mapa tipado (index.ts)
│   ├── components/
│   │   ├── layout/                # Header, Footer e navegação inferior mobile
│   │   ├── modals/                # CartModal, SearchModal, AboutModal
│   │   └── ui/                    # BrandLogo, Button, ModalShell
│   ├── config/
│   │   └── site.ts                # Endereço, contatos, WhatsApp, horários e marca
│   ├── data/
│   │   └── barbershop.ts          # Serviços, produtos, barbeiros e estatísticas
│   ├── sections/                  # Hero, categorias, serviços, produtos, combo, visita
│   ├── styles/
│   │   └── index.css              # Design tokens e estilos globais
│   ├── types/
│   │   └── barbershop.ts          # Tipos TypeScript centralizados
│   ├── utils/
│   │   ├── shopLogic.ts           # Regras de carrinho, validações e filtros
│   │   ├── shopLogic.test.ts      # Testes unitários (node:test)
│   │   ├── whatsapp.ts            # Links de agendamento com mensagem pré-preenchida
│   │   └── storage.ts             # Persistência segura em localStorage
│   ├── views/                     # HomeView, CatalogView e ContactView
│   ├── App.tsx
│   └── main.tsx
├── .github/workflows/
│   ├── ci.yml                     # CI automático (typecheck, testes e build)
│   └── deploy-gh-pages.yml        # Deploy manual/automatizado para GitHub Pages
├── Dockerfile                     # Build multi-stage (Node 22 + Nginx Alpine)
├── netlify.toml                   # Configuração pronta para Netlify
├── vercel.json                    # Configuração pronta para Vercel
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Requisitos Locais

- **Node.js `>= 20.19.0`** (recomendado **Node 22 LTS**, definido em `.nvmrc`).

## Como Rodar Localmente

```bash
# 1. Instalar dependências
npm install

# 2. Iniciar servidor de desenvolvimento (http://localhost:3000)
npm run dev
```

### Scripts Disponíveis

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor local de desenvolvimento |
| `npm run build` | Valida tipos (`tsc --noEmit`) e gera o bundle de produção em `dist/` |
| `npm run preview` | Visualiza localmente o build gerado em `dist/` |
| `npm run typecheck` | Executa checagem estrita de tipos TypeScript |
| `npm test` | Executa os testes unitários em `src/` |
| `npm run verify` | Executa `typecheck` + `test` + `build` em sequência |
| `npm run clean` | Remove a pasta `dist/` (compatível com Windows, Linux e macOS) |

## Personalização Antes do Deploy

- **Marca, endereço e contatos:** edite [`src/config/site.ts`](src/config/site.ts); os dados atuais são ilustrativos. O telefone de exemplo é `(99) 9999-9999` e o WhatsApp deve usar o formato internacional, apenas com números.
- **Serviços, preços, produtos e barbeiros:** edite [`src/data/barbershop.ts`](src/data/barbershop.ts).
- **Imagens e identidade visual:** substitua os arquivos em `src/assets/images/` e atualize [`src/assets/images/index.ts`](src/assets/images/index.ts). Ajuste também `public/favicon.svg` e `public/og-image.jpg` para a marca da barbearia.

## Guia de Deploy em Qualquer Hospedagem

O projeto gera arquivos 100% estáticos em `dist/` com caminhos relativos (`base: "./"`), funcionando tanto em domínio raiz (`https://seusite.com.br`) quanto em subpastas (`https://seusite.com.br/barbearia/`).

### 1. Vercel
1. Envie o repositório para GitHub, GitLab ou Bitbucket.
2. Importe o projeto na Vercel — o arquivo `vercel.json` configura build (`npm run build`), saída (`dist`), headers e rewrites SPA automaticamente.

### 2. Netlify
1. Conecte o repositório no painel da Netlify.
2. O arquivo `netlify.toml` já define Node 22, comando `npm run build`, pasta `dist`, redirects SPA e headers de segurança/cache.

### 3. Cloudflare Pages
1. Conecte o repositório na Cloudflare Pages.
2. Configure:
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Variável de ambiente (opcional):** `NODE_VERSION=22`
3. Os arquivos `public/_redirects` e `public/_headers` são copiados automaticamente para `dist/`.

### 4. GitHub Pages
1. Suba o projeto para um repositório no GitHub.
2. Em **Settings → Pages**, selecione **Source: GitHub Actions**.
3. Execute o workflow **Deploy to GitHub Pages** na aba **Actions** (ou adicione `push: branches: [main]` em `.github/workflows/deploy-gh-pages.yml` para publicação automática).

### 5. Hospedagem Compartilhada (Hostinger, cPanel, HostGator, Locaweb, FTP)
1. Execute `npm install` e `npm run build` localmente.
2. Envie **todo o conteúdo de dentro da pasta `dist/`** (incluindo o arquivo oculto `.htaccess`) para `public_html/` (ou para a subpasta desejada).
3. Se usar SSL/HTTPS no servidor, descomente o bloco de redirecionamento HTTPS em `public/.htaccess`.

### 6. Docker, VPS, Railway, Render, Fly.io, Coolify ou Cloud Run
O `Dockerfile` multi-stage compila o projeto com Node 22 e serve os arquivos estáticos via Nginx Alpine respeitando a variável `PORT` (padrão `80`) e expondo o healthcheck em `/health`.

```bash
# Build da imagem
docker build -t bronx-barbershop .

# Executar localmente na porta 8080
docker run --rm -p 8080:80 bronx-barbershop
```
