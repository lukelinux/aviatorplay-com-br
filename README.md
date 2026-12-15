# AviatorPlay — aviatorplay.com.br

Site editorial independente (pt-BR) sobre o jogo Aviator: o que é, mecânica, identificação de aplicativos,
probabilidades, robôs e sinais, segurança/situação regulatória e jogo responsável. Sem apostas, cadastro,
download, bônus ou links de afiliados.

- **Framework:** Astro 7 (SSG, `output: 'static'`), zero JavaScript no cliente
- **Hospedagem:** Cloudflare Pages (integração nativa com GitHub)
- **Node:** `>=22.23.4` (`.nvmrc` → 24)

## Comandos

| Comando           | Ação                                                          |
| ----------------- | ------------------------------------------------------------- |
| `npm ci`          | Instala dependências exatamente conforme o `package-lock.json` |
| `npm run dev`     | Servidor de desenvolvimento em `http://localhost:4321`         |
| `npm run build`   | Gera o site estático em `dist/`                               |
| `npm run preview` | Serve `dist/` localmente                                      |
| `npm run check`   | Verificação de tipos e diagnósticos do Astro                  |
| `npm test`        | Valida o `dist/` (rode após o build)                          |
| `npm run qa`      | `check` + `build` + `test`                                    |

## Estrutura

```
public/
  _headers            # cabeçalhos de segurança, cache e noindex de *.pages.dev
  _redirects          # 301 apenas para conteúdo histórico equivalente verificado
  fonts/              # Inter (variável, subset latino) + licença OFL
  images/             # ilustrações SVG originais + imagem OG
src/
  components/         # Header, Footer, Breadcrumbs, Seo, StructuredData, EditorialInfo,
                      # Disclosure, InfoCta, RelatedPages, ContentCard, Faq/FaqItem,
                      # Figure, DataTable, SourceList, DirectAnswer, Logo
  data/
    site.ts           # configuração, publisher, contato e autores (pendências explícitas)
    pages.ts          # URLs aprovadas, títulos, descriptions, H1, breadcrumbs, cards da home
    sources.ts        # fontes externas verificadas, com data de consulta
  layouts/            # BaseLayout (head/header/footer) e PageLayout (guias e institucionais)
  pages/              # 13 páginas aprovadas + 404 + robots.txt
  styles/global.css
  utils/seo.ts        # URLs canônicas, datas pt-BR e builders de JSON-LD
tests/dist.test.mjs   # validação do build (metadados, headings, links, schema, sitemap, robots, headers)
```

## Regras de conteúdo e SEO implementadas

- Uma única política de URL: HTTPS, barra final (`trailingSlash: 'always'`), canonical autorreferente.
- Sitemap (`@astrojs/sitemap`) somente com as 13 URLs aprovadas; 404 e perfil condicional excluídos.
- JSON-LD apenas com dados visíveis: `WebSite`, `WebPage`, `Article`, `BreadcrumbList`. Sem `Organization`
  enquanto o publisher não for confirmado; sem `FAQPage`, `Review`, `SoftwareApplication`, `Offer` ou `HowTo`.
- `robots.txt` gerado no build: produção libera rastreamento e bloqueia crawlers de treinamento de IA;
  builds de preview (`CF_PAGES_BRANCH` ≠ `main` ou `SITE_ENV=preview`) bloqueiam tudo e recebem `noindex`.

## Pendências que dependem de dados reais

Edite `src/data/site.ts` quando houver confirmação:

- `PUBLISHER` — responsável/razão social (ativa o schema `Organization` e preenche Sobre/Privacidade).
- `CONTACT.email` — canal editorial monitorado e testado (ativa o contato).
- `AUTHORS` — somente pessoas com consentimento e participação real. O perfil `/autores/magnho-jose/`
  **não deve ser criado** antes de consentimento, credenciais e participação editorial comprovados.

## Cloudflare Pages

| Configuração              | Valor           |
| ------------------------- | --------------- |
| Framework preset          | Astro           |
| Build command             | `npm run build` |
| Build output directory    | `dist`          |
| Production branch         | `main`          |
| Variável de ambiente      | `NODE_VERSION=24` (opcional; `.nvmrc` já define) |

O Cloudflare Pages redireciona automaticamente URLs sem barra final para a versão com barra.

## Política do repositório

Este repositório contém apenas código, ativos de produção, configuração e documentação técnica.
Planilhas de SEO, briefs, pesquisas de palavras-chave, relatórios estratégicos, backups do Wayback e
credenciais ficam **fora** do repositório (o `.gitignore` bloqueia `*.xlsx`, `*.csv`, `*.pdf`, `*.docx`, `.env*`).
