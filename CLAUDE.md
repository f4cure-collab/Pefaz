# Allaser — projeto Pefaz

> **URLs limpas (sem `.html`)**: desde 2026-07-28 o site usa `.htaccess` com rewrite pra URLs limpas. `/blog.html` redireciona 301 pra `/blog`, e `/blog` serve `/blog.html` internamente. **Sempre linkar sem `.html`** (`href="/blog"`, não `href="/blog.html"`). Regras estão no `.htaccess` da raiz. LiteSpeed/Apache aplicam em produção — `php -S` local não aplica (usa `.html` direto pra testar).
>
> **Cassia Fukuda NUNCA aparece no site**: saiu da empresa (2026-07-28). Nem nome, nem foto. Se encontrar refs históricas em posts do blog ou LPs, remover na mesma passada.



Site estático em construção pra substituir o WordPress atual em [allaser.com.br](https://allaser.com.br). Hospedagem: Napoleon (Brasil).

> **Pra Claude lendo este arquivo**: este projeto é colaborativo entre 2 devs. Antes de qualquer alteração maior, rode `git log --oneline -15` pra ver os commits recentes. Mantenha este arquivo atualizado quando tomar decisões arquiteturais ou concluir páginas/features.

---

## Equipe e fluxo

- **Rodrigo Carfon** (`@rodrigo-carfon`) — owner do repo, fez o design da home + setup inicial
- **Facure** (`@f4cure-collab`) — collaborator, atua em pares com Claude

Ambos com push access direto na `main`. Não usamos PRs (apenas 2 pessoas). Para mudanças grandes, comunicar antes via WhatsApp.

**Fluxo padrão:**
1. `git pull` ANTES de editar (evita conflitos)
2. Editar
3. Commits atômicos com mensagens descritivas em PT-BR (minúsculo)
4. `git push`

---

## Stack

- **Site público**: HTML5 + CSS3 + Vanilla JS. Sem framework. Sem build step. Abre direto no navegador (com servidor estático).
- **Admin**: PHP 8.1+ apenas em `/admin/`. Justificativa: editar credenciados sem mexer em código.
- **Externos**: Google Fonts (Plus Jakarta Sans + Outfit + DM Sans), three.js via CDN (hero), API do IBGE (mapa do buscador).

---

## Estrutura

```
Pefaz/
├── CLAUDE.md                      ← este arquivo (contexto do projeto)
├── index.html                     ← home (única página de conteúdo pronta)
├── encontre.html                  ← busca de credenciados
├── _template.html                 ← esqueleto pra novas páginas
├── assets/
│   ├── shared.css                 ← reset + tokens + header/footer + responsivo
│   ├── components.js              ← injeta header+footer compartilhados
│   ├── shared.js                  ← scroll header, menu mobile, FAQ accordion
│   ├── cursos-data.js             ← catálogo centralizado de cursos (window.CURSOS_DATA)
│   ├── images/                    ← assets locais (logo, fotos, thumbs, banners)
│   └── data/
│       └── credenciados.json      ← profissionais (editado via admin)
└── admin/                         ← painel PHP (auth + CRUD + multi-user)
    ├── _auth.php                  ← helpers + CSRF + sessão (include)
    ├── _header.php                ← header visual compartilhado (include)
    ├── admin.css                  ← visual do painel (segue identidade do site)
    ├── credenciados-importar.php  ← upload de CSV pra criar credenciados em massa
    ├── editar.php                 ← form de credenciado
    ├── index.php                  ← lista credenciados
    ├── login.php / logout.php
    ├── meus-dados.php             ← trocar nome/senha próprios
    ├── salvar.php                 ← endpoint CRUD credenciado
    ├── setup.php                  ← cria 1º admin (auto-bloqueia)
    ├── usuario-novo.php           ← form de usuário
    ├── usuario-salvar.php         ← endpoint CRUD usuário
    ├── usuarios.php               ← lista usuários
    ├── .htaccess                  ← protege users.json e includes
    └── backups/
        └── .htaccess              ← bloqueia listagem dos backups
```

---

## Convenções

- **Variáveis CSS globais** ficam em `:root` no `shared.css` (paleta `--lime`, `--dark-*`, `--gray-*`).
- **Componentes com paleta própria** isolam sob seletor (ex: `.buscador-wrap` usa `--brand`, `--s0`–`--s9`). Padrão a seguir pra novos componentes que tragam estilo próprio.
- **Caminhos**: absolutos a partir da raiz (`/assets/...`, `/admin/...`). Assume hospedagem na raiz do domínio. **Subpath quebraria** todo o site.
- **Header/footer do site público**: NÃO duplicar em páginas. Usar placeholders `<div id="site-header"></div>` e `<div id="site-footer"></div>` que o `components.js` preenche.
- **Header do admin**: NÃO duplicar entre páginas do `/admin/`. Usar `<?php $active_page = 'X'; include __DIR__ . '/_header.php'; ?>` no topo do `<body>` (X = `'credenciados'`, `'usuarios'` ou `'meus-dados'`). Editar `admin/_header.php` propaga a mudança em todas as páginas do admin.
- **Item de menu ativo**: cada página chama `setActiveNav('home')` (ou `'cursos'`, `'encontre'`...) no fim do `<body>`.
- **Commits**: PT-BR, minúsculo, atômicos (1 unidade de trabalho por commit), corpo explica o porquê não o quê.

---

## Páginas

| Estado | Página | Arquivo | Notas |
|---|---|---|---|
| ✅ | Home | `index.html` | **Refocada em conversão de cursos**: Hero V2 (foto Daiane + fundo abstrato em .webp) → catálogo no mesmo padrão do hub `/cursos.html` (sidebar de filtro por categoria + resultados agrupados com títulos de seção, pôsteres 9:16). Reaproveita as classes `.cursos-explorer/.cursos-filter/.filter-item/.cursos-results/.course-card` do hub — se atualizar layout num, replicar no outro. → seção Professora Daiane (#professores). Carrossel de destaques e catálogo em grid único removidos em 2026-06/07. Modal de captura ainda no DOM mas órfão (sem trigger). |
| ✅ | Encontre profissional | `encontre.html` | Mapa SVG do Brasil (IBGE), filtros, JSON com 35 credenciados |
| ❌ | ~~Cursos~~ | ~~`cursos.html`~~ | **Deletada em 2026-07-21** — Home já lista todos os 30 cursos em `#cursos-home` no mesmo padrão. Links pra `/cursos.html` no site foram redirecionados pra `/index.html#cursos-home`. Item "Cursos" removido do menu (desktop+mobile+footer) e botão "Ver Cursos" do header também. |
| ✅ | Sobre / Quem Somos | `sobre.html` | Tema claro. Hero + Missão/Visão/Valores + fundadora (Dra. Daiane) + CTA. **Recebeu (2026-06-09)** seções movidas da home: Por que Allaser, Depoimentos em vídeo, FAQ (#faq). A seção Professora Daiane (#professores) voltou pra home em 2026-06-26. Reorganizar depois. |
| 🔲 | Professores | `professores.html` | |
| 🔲 | FAQ completo | `faq.html` | |
| ✅ | Sobre o Laser | `sobre-o-laser.html` | Recriada do WP. Sub-nav sticky com scrollspy. Âncoras: #historia, #reparacao, #analgesico, #antiinflamatorio, #contraindicacoes, #tiposdelaser, #equipamentos. Imagens locais `laser-*` em `/assets/images/` |
| 🔲 | Contato | `contato.html` | |
| ✅ | Blog (index + posts) | `blog.html` + `blog/` | Estático, gerado por `scripts/generate-blog.js`. **Fonte de dados mudou 2026-08-14**: agora consome `cursos.allaser.com.br/api/site-blog.php?slug=allaser&full=1` (backend Allaser) em vez do WP-JSON (WP foi desligado). Retorna 85 artigos (78 com imagem) em uma chamada com `content_html`. Encoding UTF-8 correto. Regera com `node scripts/generate-blog.js --all`. Ficheiros órfãos: 8 posts antigos no repo que não estão mais na API — regeração não deleta (só sobrescreve o que existe). |
| ✅ | Categorias do blog | filtro local no `blog.html?cat=<slug>` | Reaproveita o filtro por `data-cat` que já existia. Adicionado `data-cat-slug` em cada botão + suporte a `?cat=<slug>` na URL (JS lê no load, aplica filtro, cliques atualizam URL via `history.replaceState`). Footer aponta pra `/blog.html?cat=X` — não gera páginas separadas por categoria. |
| ✅ | LP Fotobiomodulação na Oncologia (curso completo) | `lps/cursos/fotobiomodulacao-na-oncologia.html` | Criada em 2026-06-26 a partir da LP da masterclass de oncologia. Mesma identidade visual, mesmas imagens, mesmos 6 tópicos. Adapta copy para "curso completo" (CTA "Quero me matricular", "Acesso imediato após a inscrição"). Form posta em `/lps/cursos/submit-lead.php`, redirect pós-submit para `https://allasercursos.odoo.com/shop/fotobiomodulacao-na-oncologia-293`. A LP da masterclass (`lps/masterclasses/fotobiomodulacao-oncologia.html`) permanece intacta. |
| ✅ | LP Start Laser Presencial POA | `lps/cursos/start-laser-poa.html` | Criada 2026-07-28. Presencial em Porto Alegre com a Profa. Dra. Daiane Meneguzzo (foto Daiane sozinha, do WP `Design-sem-nome-16-e1764021800319.png` → `daiane.webp`). CTA em 6 pontos abre **modal Kommo** (nome/email/telefone) → posta em `/lps/cursos/submit-lead.php` → redireciona pro Eduzz `chk.eduzz.com/39YN53ADWO`. 4 lotes com bônus: Lote 1 (5v, livro ILIB) · Lote 2 (15v, hands on 26/09-11/11-11/12) · Lote 3 (20v, masterclass à escolha) · Lote 4 (sem bônus). Assets em `/assets/images/lps/start-laser-poa/` — autônoma do WP. |
| ✅ | LPs de curso replicadas do WP | `lps/cursos/*.html` + `lps/masterclasses/*.html` | **Reescritas do zero em 2026-07-05** — HTML/CSS enxuto (~18KB cada, era 1.5MB no clone Elementor). 4 iterações: (1) reescrita base; (2) ajustes manuais; (3) workflow multiperspectiva 3 lentes (27 análises → 108 findings → 52 fixes paralelos); (4) workflow adversarial 3 juízes céticos + fixes manuais nas 2 mais fracas. Scores adversariais finais (média 65/100): rinite 82, os outros 72, fotoneuro/pos-parto corrigidos manualmente pós-score. Cada LP com paleta e layout próprios: laserpuntura (branco/verde vibrante + estátua + 3 fotos profs reais), start-laser (dark + lime + Daiane + glow), feridas (creme + hero mão + 4 profs), fisioterapia (branco/lime + foto joelho fisio2.png), fotoneuromodulacao (dark neuro + bullets sobre card), pos-parto (branco + banner real das alunas), especialidades-medicas (dark + dourado + 2 fotos médicos + depoimentos), rinite (dark + vermelho + Daiane + instrutora), bronquiolite (dark + pulmões + oliva + benefícios). Todas com GTM/Pixel, modal submit-lead, redirect Odoo. Refs WP em `_wp_refs/*.png`, prod em `_prod_shots/*.png`. |
| ✅ | Política de Privacidade | `politica-de-privacidade.html` | LGPD completa: dados coletados, uso, compartilhamento, cookies, direitos do titular, retenção, segurança. Contato: contato@allaser.com.br. |
| ✅ | Termos e Condições | `termos-e-condicoes.html` | Aceite, serviços, cadastro, pagamento, política de cancelamento (art. 49 CDC — 7 dias), propriedade intelectual, foro Campinas-SP. |
| ✅ | Meu carrinho | `carrinho.html` | Lista items via `Api.cartList()`, permite mudar qty, remover. Botão "Finalizar compra" faz `window.location = Api.URLS.checkout` (redireciona pro checkout do backend em `cursos.allaser.com.br/checkout`). Cupom, login, pagamento — tudo lá. |

> **Menu enxuto** (atualizado 2026-07-21): header lista Home, Quem Somos, Sobre o Laser, Blog, Encontre um Profissional. **Item "Cursos" foi removido** — Home já tem o catálogo completo em `#cursos-home`. Botão "Entrar" no header abre popup de login (via `Api.login()`) em vez de redirecionar.

---

## Admin (`/admin/`)

Sistema próprio em PHP pra gerenciar credenciados sem mexer em código.

### Pra rodar localmente

```bash
# instala PHP 8.3 se não tiver
winget install PHP.PHP.8.3

# servidor (serve estático + processa PHP):
php -S localhost:8000 -t Pefaz
```

Depois acessa `http://localhost:8000/admin/setup.php` pra criar TEU usuário local. Cada ambiente (dev local + servidor de produção) tem seu próprio `users.json` (gitignored).

### Funcionalidades
- Login bcrypt + sessão 1h + CSRF + regeneração de session ID
- CRUD de credenciados (lista com busca client-side, add/edit/del)
- Backup automático antes de cada save (mantém últimos 10 em `/admin/backups/`)
- Multi-usuário: `usuarios.php` (lista + add/del), `meus-dados.php` (trocar nome/senha próprios)
- Setup primeiro uso: `setup.php` cria 1º admin e auto-bloqueia depois

### Em produção (Napoleon)
1. `git pull` no servidor
2. Visitar `https://allaser.com.br/admin/setup.php` UMA vez pra criar conta master
3. Deletar `setup.php` por segurança extra
4. Conferir que `assets/data/credenciados.json` é gravável pelo PHP, e `/admin/backups/` é criável

---

## Decisões arquiteturais

1. **Site estático + PHP só onde precisa**. WordPress descartado (mantém o design novo, ganha velocidade, perde dor de manutenção).
2. **Imagens locais** (em `/assets/images/`) — site é autônomo do servidor antigo.
3. **Multi-usuário desde o início** — `users.json` é array de usuários, não senha única. Estrutura preparada pra muitos.
4. **Blog vai virar estático também** (decidido, não implementado).
5. **Email noreply do GitHub** nos commits (privacidade dos devs).
6. **Variáveis CSS isoladas por componente** quando trazem paleta própria.
7. **Admin segue identidade do site público** — mesma logo, mesmas fontes (Plus Jakarta Sans + Outfit), mesma paleta lime/dark, mesmo padrão de header sticky branco. Diferenciado por uma badge "Admin" verde-lima ao lado do logo.
8. **Catálogo de cursos centralizado em `assets/cursos-data.js`** (`window.CURSOS_DATA`) — único ponto de verdade para nome, descrição, thumb, URL e categoria de cada produto. `cursos.html` consome esse arquivo via JS e renderiza dinamicamente. Para adicionar ou editar um curso, edite apenas `cursos-data.js`.
9. **Checkout dos cursos via Odoo** (`allazercursos.odoo.com.br`) — todos os links de inscrição apontam para o Odoo. O site estático é vitrine; a transação ocorre fora.
10. **Página de cursos usa tema claro** (mesma paleta da home: branco/cinza + lime-dark) — não segue o estilo dark das seções de destaque internas. Decisão visual para manter coerência com o restante do site.
11. **Capas de curso no formato pôster 9:16** — 30 capas oficiais em `/assets/images/capas-cursos/`. Tanto a home (`index.html`) quanto o hub (`cursos.html`) usam fundo branco com cards-pôster verticais sem moldura, hover scale + sombra + borda lime. **Cursos sem capa foram removidos do catálogo** (2026-06-26) — agora só aparecem os 30 com pôster. Para adicionar curso novo, providencie capa 9:16, copie para `/assets/images/capas-cursos/`, adicione entrada em `cursos-data.js` com `thumb` apontando para o arquivo.
12. **Ecommerce — front do catálogo + carrinho** (contrato v2, 2026-07-02). Backend já no ar em `cursos.allaser.com.br` (subdomínio aponta pro VPS Pefaz). **Escopo do site allaser: SÓ catálogo + carrinho + botão "Finalizar compra"**. Login, cadastro, checkout, pagamento, matrícula, minhas compras — TUDO servido pelo backend em `cursos.allaser.com.br`. O site allaser só linka pra lá. Regras invioláveis do contrato: (a) TODO fetch com `credentials:'include'` — cookies com `Domain=.allaser.com.br` são compartilhados; (b) Front NUNCA calcula nem manda preço — só `product_slug`, `offer_id?` e `qty`. Preços vêm de `/api/catalog.php` e são sincronizados nos cards via `Api.syncPrices()`; (c) Todo POST precisa do header `X-CSRF` — token vem de `/api/me.php` no boot e fica guardado no `Api`; (d) NÃO disparar `fbq('track','Purchase')` — o backend faz isso na página de checkout dele. Endpoints em uso: `GET /api/me.php`, `GET /api/catalog.php`, `GET /api/cart-list.php`, `POST /api/cart-add.php`, `POST /api/cart-update.php` (qty 0 = remove), `POST /api/cart-remove.php`. Cliente e URLs do backend em `assets/api.js` (`Api.URLS.checkout|login|logout|account|myOrders`).

13. **Allaser News — revista + cadastro** (2026-09-16). Revista em `/allasernews/` (ver `allasernews/README.md` para publicar uma edição). O formulário "Receba a Allaser News" fala com o backend por `Api.newsSubscribe()` → **`POST /api/news-subscribe.php`**, endpoint próprio: não é `store-lead.php` (aquele cria carrinho + prefill de checkout) nem `free-enroll-request.php` (cria conta e manda link de senha). Campos: `name`, `email`, `phone` (opcional, E.164 fora do BR), `consent`, `source:"allasernews"`, `latest_edition`, `pagina`, UTMs e `ind`. Resposta esperada `{ok:true}` ou `{ok:false,error}`. Endpoint no ar desde 2026-09-17. Sucesso é só `{ok:true}`; `422` devolve mensagem de validação pronta pra pessoa ler e o resto vira "tente de novo". Falha de sistema (não de validação) registra a tentativa no `track.php` como `news_subscribe_falhou` com todos os campos, pra o contato não sumir e dar pra recuperar à mão — **isso não vira sucesso na tela**: prometer "cadastro confirmado" sem o backend ter aceitado deixaria a pessoa esperando uma revista que nunca chega. **O `latest_edition` sai do `href` do primeiro cartão de edição**, porque o backend monta o link do e-mail como `https://allaser.com.br/allasernews/<latest_edition>` — cartão fora de ordem manda e-mail pra edição errada. O **mesmo cadastro está no rodapé** (`wireFooterNews` em `components.js`), presente em todas as páginas que usam o footer compartilhado — 8 institucionais + 88 do blog; as LPs de tráfego pago têm footer próprio e não entram. Lá não há cartão pra ler, então o slug vem da constante `NEWS_LATEST_EDITION`, que **precisa ser atualizada a cada edição nova** junto com o cartão. O rodapé pede nome + e-mail + aceite porque o backend recusa sem os três; o campo único de e-mail que existia antes nunca teria funcionado. Quando o endpoint existir, o caminho normal assume sozinho, sem tocar no front. Comportamento em `assets/allasernews/inscricao.js`; o HTML nasce com o botão desabilitado de propósito, e é o script que o libera.
14. **Menu do header** (2026-09-16). Ordem: **Cursos · Quem Somos · Sobre o Laser · Allaser News · Blog · Encontre um Profissional**. "Cursos" (antigo "Home") aponta pra `/#cursos-home` — a própria home, já rolada até o catálogo, pulando a hero. Por isso `#cursos-home` ganhou `scroll-margin-top` no `index.html` (o header sticky cobriria o título) e `shared.js` fecha o painel mobile ao clicar em qualquer `.mnav__link` (âncora na mesma página não recarrega, e o menu ficaria aberto com o scroll travado). A home chama `setActiveNav('cursos')`.

15. **Start Laser presencial — uma LP por turma** (2026-10-05). Cada cidade tem sua própria LP: `lps/cursos/start-laser-poa.html` (Porto Alegre, 18–19/09/2026) e `lps/cursos/start-laser-sp.html` (São Paulo, 6–7/11/2026). A de SP nasceu como cópia da de POA; o que muda entre elas é cidade, data, `data-produto` e os bônus por lote. **Os dois compartilham os mesmos assets** em `/assets/images/lps/start-laser-poa/` e `/assets/videos/lps/start-laser-poa/` — são a professora, os depoimentos, o logo, o selo MEC e um fundo abstrato de luz, nada específico de cidade. Duplicar significaria ~9 MB de vídeo a mais no deploy e duas cópias pra atualizar; o nome da pasta ficou com "poa" por ser a primeira turma.
    - **`data-produto` tem que ser o `product_slug` do backend**, que é o que `lp-checkout.js` manda em `product_slug`. Confira em `/api/site-courses.php` (campo `product_slug`, não o `id`, que na vitrine vem como `copia-de-…`). SP usa `curso-presencial-de-laserterapia-para-profissionais-da-saude-start-laser-sao-paulo-06-e-07-de-novembro-2026`.
    - ⚠ **A LP de POA aponta pra um slug que não existe no catálogo** (`…starlaser-18-e-19-de-setembro-porto-alegre-rs`), tanto no `data-produto` quanto no mapa do `generate-lp-schema.js`. Por isso o gerador pula essa LP todo dia e o JSON-LD dela está congelado. Vale testar o botão de inscrição dessa turma antes de rodar tráfego.

16. **Toda página de captura precisa registrar a visita** (2026-10-25). Sem isso o painel "Tráfego do site" do sistema não sabe de onde veio quem se cadastrou. Em **toda LP nova**, junto do bloco de `ind.js` + `utm-capture.js`:

    ```html
    <script src="/assets/api.js"></script>
    <script>if(window.Api&&typeof Api.boot==="function")Api.boot();</script>
    ```

    `Api.boot()` é o que dispara o `page_view` no `track.php`. Tem que rodar **na abertura da página**, não no envio do formulário — era esse o furo nas masterclasses, onde a visita só existia para quem preenchia. Onde o submit também precisa do boot (pelo CSRF), guardar a promessa numa variável e reaproveitar (`if (!boot) boot = Api.boot()`), nunca chamar duas vezes. O `.catch(function(){})` no boot é proposital: rastreamento não pode impedir ninguém de se inscrever.

    **Como conferir**: abrir a página, aba Rede do navegador, e ver um `POST` para `cursos.allaser.com.br/api/track.php` com `"event":"page_view"` logo ao abrir, antes de preencher qualquer coisa.

    **Vale para toda página de captura, sem exceção** — 23 hoje. As que carregam `components.js` (index, sobre, encontre, carrinho, allasernews, blog) já bootam por dentro dele (`injectWidget` → `ensureApi` → `Api.boot()`) e não precisam do bloco; quem precisa são as LPs em `/lps/`, que não carregam o componente, e páginas soltas como `oferta.html`. Para achar o que falta: `grep -lE 'lp-checkout\.js|Api\.freeEnroll|Api\.storeLead|id="leadForm"|data-open-lead|data-produto'` cruzado com quem não tem `api.js` nem `components.js`.

17. **/encontre — credenciados vêm do sistema** (2026-11-04). A lista é gerenciada no sistema da Allaser e servida por `GET https://cursos.allaser.com.br/api/site-credenciados.php?slug=allaser` (array puro, 9 campos de texto: `nome`, `registro`, `estado`, `cidade`, `especialidade`, `email`, `whatsapp`, `instagram`, `site`; vazio = `""`; `estado` em sigla de 2 letras; `whatsapp` só dígitos com 55). Mudança feita no sistema leva até ~1 min para aparecer.

    **A página tenta três fontes, nesta ordem, e nunca pode ficar vazia**: API → `localStorage` (`allaser:credenciados:v1`, 7 dias) → `assets/data/credenciados.json`, que **continua no site como reserva e não deve ser apagado**. Uma resposta `[]` conta como **falha**, não como "nenhum credenciado" — o endpoint devolve lista vazia até a equipe clicar em "Trazer a lista atual do site" no sistema, e até lá a reserva é o que segura a página. O console diz qual fonte entrou (`[credenciados] N profissionais — fonte: …`).

    **O `estado` é a chave do mapa**: não há latitude/longitude em lugar nenhum. O "mapa" é um cartograma SVG montado da malha do IBGE em runtime, e cada profissional entra na contagem da sua UF pela sigla. Sigla errada = some do mapa. Especialidade nova vira opção de filtro sozinha, mas só ganha cor própria se entrar no `EC_MAP`.

18. **Cache: páginas HTML revalidam sempre** (2026-11-05). O LiteSpeed da Napoleon manda `Cache-Control` de até 1 ano por padrão. O `.htaccess` já corrigia isso para `css|js|json`, mas **o html tinha ficado de fora** — e sem `Cache-Control` nenhum o navegador aplica cache heurístico e serve a página antiga depois do deploy. Foi o que escondeu o botão "Continuar comprando" do `/carrinho` já publicado. Agora o html entra na regra por dois caminhos: a extensão no `FilesMatch` **e** uma regra por `Content-Type text/html`, porque as URLs do site são limpas (`/carrinho`, não `/carrinho.html`) e o `FilesMatch` nem sempre alcança o arquivo depois do rewrite interno. Imagens, vídeo e fontes seguem com 1 ano. **Conferir com `curl -sI <url> | grep -i cache-control` sempre que um deploy "não aparecer".**

---

## Migração WP → site novo (2026-08-13 / 2026-08-14)

- **Novo Document Root**: `allaser.com.br` e `novo.allaser.com.br` apontam ambos pra `/public_html/` (o site novo). `novo.allaser.com.br` faz **301 pra allaser.com.br** via regra no topo do `.htaccess` (bloco "0) Subdominio de staging → dominio oficial") pra não indexar duas cópias.
- **Deploy**: usuário FTP `deploy@allaser.com.br` chrootado em `/public_html/`. Secrets `FTP_USERNAME`/`FTP_PASSWORD` no GitHub. Rota `.github/workflows/deploy.yml` com `server-dir: /`.
- **Servidor atual (migrado 2026-09-13)**: a Napoleon migrou a hospedagem de `pro105.dnspro.com.br` (`187.33.241.40`) para **`pro133.dnspro.com.br` (`177.104.186.232`)** e suspendeu a conta antiga. O host FTP nos workflows aponta pro `pro133`. Se aparecer `suspendedpage.cgi`, o DNS voltou pro IP velho.
- **DNS fica no Cloudflare, não na Napoleon** (nameservers `peyton`/`kenia.ns.cloudflare.com`), com todos os registros em **DNS only** (proxy desligado). Consequência: em migração de servidor a Napoleon **não** atualiza nada — os registros A têm que ser trocados à mão no Cloudflare. Registros que apontam pro Napoleon: `@`, `www`, `*` (wildcard), `mail`, `webmail`, `ftp`. **Não mexer** em `cursos` e `admin` → `187.77.7.26` (VPS Pefaz, servidor diferente), nem em MX/SPF/DKIM/DMARC.
- **WordPress antigo**: pasta `/wp_backup/` no cPanel + backup completo `.tar.gz` no PC do Facure (JetBackup).
- **Redirects 301 do WP → site novo**: bloco no `.htaccess` (regra 2). Padrão pra novas rotas do WP que forem descobertas:
  - **Cursos com LP dedicada**: `RewriteRule ^cursos/<slug-antigo>/?$ /lps/cursos/<slug-novo> [R=301,L]` — **precisa vir antes** da regra genérica `^cursos/.*` (senão o genérico captura).
  - **Cursos sem LP**: cai no fallback `^cursos/.*` → `/#cursos-home`.
  - **Blog**: regra 3 já resolve automaticamente (`/slug` → `/blog/slug` se `/blog/slug.html` existe).
- **Fluxo do sistema pós-migração**: rodam 326 URLs antigas contra o novo. Estado em 2026-08-14: 209 redirecionam certo, 12 cursos foram adicionados manualmente (bloco "Cursos antigos do WP com LP dedicada" no `.htaccess`), 92 pendentes (planilha `sugestao-redirecionamentos.csv` do agente do sistema — cursos extintos → `/#cursos-home`, artigos → `/blog`).

---

## Schema.org / Rich Results Google (JSON-LD Product/Offer)

- **15 LPs de curso** têm bloco `<script type="application/ld+json">` no `<head>` com `Product` + `Offer` completos. Ativado 2026-08-14 depois de aviso do Google Search Console apontando 5 campos faltantes (`validFrom`, `shippingDetails`, `hasMerchantReturnPolicy`, identificador global, `priceSpecification.validFrom`). Todos preenchidos.
- **Como se gera**: `node scripts/generate-lp-schema.js`. Puxa preço vivo de `cursos.allaser.com.br/api/catalog.php` e injeta o schema entre marcadores `<!-- schema:start -->` e `<!-- schema:end -->` no `<head>` de cada LP. **Idempotente** — rodar de novo substitui o bloco, não duplica.
- **Mapa LP → produto do catálogo** fica no topo do script (constante `LP_PRODUTO`). Se um slug do backend mudar, atualiza esse mapa e roda o script. Uma LP sem produto correspondente (`lps/masterclasses/laserterapia-na-pratica.html`) fica de fora — não vende.
- **Refresh automático**: workflow `.github/workflows/refresh-schema.yml` roda o script 1x/dia (09:00 UTC / 06:00 BRT) via cron; se algum preço mudou, commita como `github-actions[bot]` e o push aciona o deploy. Também dá pra rodar manualmente pelo botão "Run workflow" no GitHub Actions.
- **Política de reembolso no schema**: 7 dias corridos (art. 49 CDC), coerente com `termos-e-condicoes.html` seção 6. Se mudar lá, atualiza no script também (`merchantReturnDays` em `buildSchema`).
- **Sem GTIN**: cursos online não têm GTIN. Google aceita `brand` + `sku` + `productID` como identificador global equivalente.

---

## Tracking (Google Ads + Meta Pixel)

- **Google Ads**: gtag direto, `AW-17799924563`. Conversão de Lead: `AW-17799924563/1pQVCPC3ruEcENOW1adC`. **Nada de GTM** — o container `GTM-KTHL2SP9` foi removido do site inteiro em 2026-08-13. Justificativa: menos uma camada, config fica no repo, fim do dashboard.
- **Como é injetado**:
  - Site principal (home, blog, sobre, cursos, etc.): via `assets/components.js` → função `ensureAds()` injeta `/assets/gads.js` dinâmico. Não precisa colocar `<script>` na página.
  - LPs (`lps/cursos/*`, `lps/masterclasses/*`): `<script src="/assets/gads.js" defer></script>` no `<head>` de cada LP. Precisa ser inline porque as LPs não usam components.js.
- **Como dispara conversão** (`assets/gads.js`):
  - **Automático**: qualquer `<form>` com id `leadForm`, `lead-form`, `hdrSignupForm` ou atributo `data-lead-form` dispara `conversion` no submit. Listener em captura, roda antes de qualquer handler que faça `preventDefault`.
  - **Manual**: chamar `window.gtag_report_conversion(url?)`. Sem argumento, só dispara. Com `url`, dispara + redireciona quando o Google confirma (ou fallback 1s). Retorna `false` — pode usar inline em `<a onclick="return gtag_report_conversion('/obrigado')">`.
- **Meta Pixel**: `885615589651085`, `fbq('track','PageView')`. Instalado nas LPs (inline no `<head>`) e no site principal via components.js (`ensureFbPixel()`, se existir — checar). NÃO disparar `fbq('track','Purchase')` — quem faz é o backend do checkout em `cursos.allaser.com.br`.

---

## Gotchas conhecidos

- **`users.json` e `admin/backups/credenciados-*.json` são gitignored** — cada ambiente tem o seu. Não tente "sincronizar".
- **Mapa do buscador** depende da API do IBGE (`servicodados.ibge.gov.br`). Sem internet, mostra erro com botão de retry.
- **WhatsApp `5519984231452`** está hardcoded em vários lugares (header, modal, footer, CTAs). Mudança = busca-e-substitui.
- **URLs absolutas em todo o site** (`/assets/...`, `/admin/...`). Quebra se hospedar em subpath.
- **`100vh` em iOS Safari** pode dar layout shift pela barra do navegador. Considerar `100dvh` se virar problema.
- **CRLF warnings** ao commitar — `core.autocrlf=true` do Git for Windows convertendo line endings. Normal, não é erro.
- **YouTube embed em vídeo "Não listado"**: a flag **"Permitir incorporação"** é uma configuração SEPARADA da visibilidade — está em Detalhes → Mostrar mais. Sem ela ligada, o embed mostra "Vídeo indisponível" mesmo o vídeo estando no ar. Verificar por vídeo no YouTube Studio quando algum embed falhar.
- **`cursos-data.js` tem 31 entradas** — todos com capa 9:16 em `/assets/images/capas-cursos/`. Histórico: Laserpuntura removido 2026-07-23; Plantão de Dúvidas removido 2026-07-24 (produto descontinuado); 3 eventos gravados adicionados 2026-07-24 (v-forum-2025, iv-forum-2024, ilib-summit-2023) com capas placeholder geradas — trocar quando tiver capa real.
- **Cursos com checkout novo (via `cursos.allaser.com.br/checkout?add=<slug>`)**: fisioterapia, hands-on-dosimetria, v-forum-2025, iv-forum-2024, ilib-summit-2023. Os demais continuam apontando pro Odoo antigo em `allasercursos.odoo.com/shop/...` — regra oficial: **a lista de checkout válido sempre sai de `https://cursos.allaser.com.br/api/catalog.php`** (só linkar o que aparece lá). Se adicionar curso novo no site, confirmar antes se ele está no catalog.php. Cursos sem capa (presenciais com data específica, fóruns gravados, materiais avulsos, plantão start-laser, combos ocultos, avançados) foram removidos em 2026-06-26 quando padronizamos o pôster 9:16. Se precisar reativar algum, providencie a capa antes de re-adicionar no `cursos-data.js`.
- **`body { overflow-x: clip }`** (não `hidden`) em `shared.css` — necessário para que `position: sticky` funcione dentro de containers com overflow. Não reverter para `hidden`.
- **Imagens do blog quebradas por bug de migração histórico**: 82 arquivos em `assets/images/blog/` eram HTML disfarçado com extensão `.jpg`/`.png`/`.jpeg` — o script que migrou do WP em julho salvou páginas HTML de erro do WordPress quando a imagem original não existia. Fix aplicado 2026-07-29: refs removidas dos posts (29 posts limpos) + arquivos deletados. **Se for baixar imagens do WP novamente, validar magic number** (`FF D8` JPEG, `89 50 4E 47` PNG, `47 49 46` GIF, `RIFF...WEBP`) antes de gravar — content-type do HTTP não é confiável, o WP retorna 200 com HTML mesmo pra 404.
- **Pipeline de otimização de imagens**: as capas em `/assets/images/capas-cursos/` foram redimensionadas in-place de 1080×1920 (~190 KB cada) para 540×960 (~40 KB cada) em 2026-06-26 pra resolver LCP de 12,9s. Os arquivos originais 1080×1920 ficam em `C:\Users\Pichau\Documents\allaser-capas-cursos\imagens\` — fonte de verdade caso precise regerar. Hero usa `.webp` (era `.png` de 1,2 MB → 25 KB). Comando padrão: `ffmpeg -i in.webp -vf "scale=540:960:flags=lanczos" -c:v libwebp -quality 78 -compression_level 6 out.webp`. Pra adicionar capa nova, redimensione para 540×960 antes de copiar pro repo.
- **`section { padding: 96px 32px }` é global** em `shared.css` (`64px 20px` até 640px): toda `<section>` nova herda. Seção que cuida do próprio espaçamento precisa anular. Foi o que deixou a hero ALLBLACK do celular com 64px vazios em cima e embaixo (corrigido em 11/11/2026); no desktop ela ainda herda os 96px — foi aprovada assim, não zerar sem conferir o visual.
- **`setActiveNav()` chamado cedo demais em `sobre.html`, `sobre-o-laser.html` e `_template.html`**: o `components.js` carrega com `defer`, mas o script inline logo abaixo chama `setActiveNav('...')` na hora — a função ainda não existe, dá ReferenceError e o resto daquele script não roda. Medido em `sobre-o-laser.html`: nenhuma aba da subnavegação fica ativa e o clique nas abas cai na âncora nativa, com o título escondido atrás do header. `index.html` e `encontre.html` fazem certo (dentro de `DOMContentLoaded`). Achado em 10/11/2026, **não corrigido**.
- **Carrinho vazio**: `.cart-empty svg { width:48px }` foi escrito para o ícone grande, mas pega também a seta do botão "Ver cursos", que fica gigante. Não corrigido.
- **Cinco posts do blog com acentuação corrompida no próprio arquivo** ("VocÃª", "conferÃªncias"): `604-2`, `allaser-inicia-credenciamento`, `curso-de-laser-em-feridas-inscricoes-abertas` e mais dois (`grep -lE 'VocÃª|Ã§Ã£o' blog/*.html`). Herança da migração do WP. Não corrigido.

---

## Tarefas pendentes

Lista oficial de pendências está em **[GitHub Issues](https://github.com/rodrigo-carfon/Pefaz/issues)**.

No terminal:
```bash
gh issue list                  # ver todas as abertas
gh issue view 3                # detalhes da #3
gh issue close 3               # fechar (manual)
```

Pra **fechar uma issue automaticamente** ao terminar a tarefa, inclua `closes #N` na mensagem do commit:
```bash
git commit -m "constroi pagina cursos.html — closes #1"
git push
# → Issue #1 fecha sozinha quando o push chega no GitHub
```

Labels usadas: `page` (pendente), `bug`, `backend`, `admin`, `priority:high`, `easy`.

---

## Allaser News (revista mensal — 11/09/2026)

- Acervo em `/allasernews/`; edição especial #35 em `/allasernews/setembro2026` (17 páginas). Mês editorial corrigido a pedido da editora em 16/09/2026; endereço de agosto redireciona para setembro. Datas históricas das matérias nas páginas 4 e 5 preservadas.
- Páginas originais como WebP + JSON editorial/links; leitor estático mobile-first com virada, índice e zoom. Sempre exibe imagens e textos juntos, sem modo textual separado. Sem API ou iframe Canva.
- StPageFlip 2.0.7 (MIT) auto-hospedado em `assets/vendor/page-flip/`. Não atualizar sem retestar pares, toque, zoom e fallback em imagens.
- Estrutura e publicação dos meses seguintes: `allasernews/README.md`. Preserve edições anteriores e o mês editorial de cada fonte.
- Usa header/footer compartilhados; alterações visuais ficam isoladas em `assets/allasernews/revista.css`. Publicação pelo deploy normal da main.
- Apresentação de agosto usa `mockup-capa-v1.png`, cópia intacta do mockup aprovado, com recorte visual CSS do fundo. Não aplicar perspectiva/lombada adicional; as páginas do leitor continuam nos originais planos.

## Tema ALLBLACK (Black Friday — 10/11/2026)

- Tema de campanha, preto e vermelho. **Não é cópia do site**: é uma chave. `ATIVO` em `assets/black-friday.js` liga/desliga para o público. Ficou ligado de 13/11/2026 (~19:15) a 30/11/2026. **Desligado (`false`) em 30/11/2026**, a pedido do Facure, no fim da campanha: o site voltou às cores normais. Os arquivos do tema continuam no repo, sem efeito para o público. Para religar numa próxima campanha, voltar para `true` e dar push.
- **Prévia sem divulgar**: `/black-friday` é um painel: um botão que liga/desliga o tema só naquele navegador (cookie `allaser_bf_preview2` — o nome mudou em 30/11/2026 para derrubar de uma vez todas as prévias ligadas durante a campanha; trocar o nome de novo, em `black-friday.js` e `black-friday.html`, repete o efeito, 30 dias) e um botão que abre o site em outra aba, no modo escolhido. A página não liga nada sozinha. `?bf=on` / `?bf=off` em qualquer página fazem o mesmo. A página é `noindex` e não está no sitemap. Não mandar link com `?bf=on` para fora do time: quem abrir passa a ver o tema.
- **Escopo**: home, carrinho, institucionais, blog, Allaser News e a página de produto do catálogo, `lps/generico.html` (98 páginas). **As LPs de campanha em `/lps/cursos/` e `/lps/masterclasses/` e `oferta.html` ficam de fora** (decisão do Facure: paleta própria, tráfego pago). `lps/generico.html` entra porque não é LP: é a página que abre ao clicar num curso da home, com header e tokens do site.
- Cada página do escopo tem só `<script src="/assets/black-friday.js"></script>` no `<head>` — síncrono de propósito: põe `data-bf` no `<html>` antes da primeira pintura. É o script que pede `assets/black-friday.css`, e só com o tema ligado: visitante do site claro não baixa CSS nem imagem da campanha. **Página nova precisa dessa linha.**
- Todo o CSS do tema é prefixado por `html[data-bf]`. Nunca mexer nas cores do site claro por causa do tema. O lima vira vermelho em tudo, menos no logo (que é imagem).
- A home tem uma hero própria (`<section class="bf-hero" hidden>`) que substitui a normal só com o tema ligado. Imagens em `assets/images/black-friday/`: o fundo foi gerado por script (sem IA), a foto é a original recortada.
- A faixa do topo fica fixa na rolagem. `--bf-bar-h` (medido pelo JS) desloca o header e tudo que é sticky abaixo dele; elemento sticky novo precisa somar essa variável no tema.
- A seção 12 do CSS (institucionais, blog, revista) foi **gerada por varredura** de cor cravada, porque essas páginas quase não usam os tokens. As páginas da revista ficam claras de propósito (é papel).
- **Faixa de desconto nos cartões de curso vem do sistema** (12/11/2026), não do tema. Cada curso de `site-courses.php` traz `campanha`: `null` ou `{ nome, desconto_pct, texto, publico }`. `cardHtml` em `index.html` desenha a faixa (`.bf-faixa`) com `nome` + `texto`, e "para alunos" quando `publico` é `alunos`. O desenho foi escolhido pelo Pedro: faixa preta grossa na diagonal, borda e porcentagem em vermelho; é a mesma folha de `admin.allaser.com.br/css/faixa-campanha.css` — não redesenhar sem ele pedir. **Não há data, chave nem lista no site**: o campo aparece em 13/11/2026 19:35 e some em 30/11/2026 23:59 por conta do sistema. A faixa **não depende do tema escuro** — aparece também no site claro. Só nome e porcentagem, nunca valor em reais nem "de/por".
- **A mesma faixa aparece na capa da página de produto** (`lps/generico.html`, dentro de `.lp-hero__banner-wrap`), desde 16/11/2026 — os anúncios da Black levam direto para essas páginas (`?slug=fotoneuromodulacao`, `start-laser`, `ilib`, `feridas`) e elas abriam sem o desconto. Mesma regra e mesma marcação da home; o CSS `.bf-faixa` está **copiado** no `<style>` da página (o da home é inline em `index.html`): mudou num, mudar no outro. Quem já tem o curso não vê a faixa (`.lp-hero.is-owned`). O "R$ 120,00" que aparece no texto de alguns cursos é a taxa do certificado MEC, escrita na descrição que vem do sistema — não é da faixa.
- **Faixa só com dado ao vivo**: `api-vitrine.js` zera `campanha` quando a vitrine vem do cache local ou do snapshot do deploy (`semCampanha`). Faixa é promessa de desconto; com a API fora do ar é melhor não mostrar do que mostrar uma vencida. Não remover.
- **Prévia da campanha**: abrir o site com `?previa=<chave>` repassa a chave à API (`&previa=`), que devolve a vitrine como vai ficar. A chave não fica em arquivo nenhum do site (são públicos) — quem a tem é o Facure. Resposta de prévia não entra no cache local.
- **Não verificado em localhost**: o formulário da RD Station dos posts (70 páginas) no tema escuro — ele só renderiza no domínio real.
- Fim da campanha: `ATIVO = false` basta. Remoção completa = apagar `assets/black-friday.*`, `assets/images/black-friday/`, `black-friday.html`, a linha de script das páginas e o bloco `.bf-hero` da home.

## Tema de Natal (09/12/2026)

- Mesmo esquema da ALLBLACK: **é uma chave**, não uma cópia do site. `ATIVO` em `assets/natal.js` liga/desliga para o público. Nasceu desligado, em prévia, e foi **ligado para o público (`true`) em 09/12/2026**, a pedido do Facure. Para desligar depois do Natal: voltar para `false` e dar push.
- **O Natal é claro**: não mexe nas cores do site. É uma camada por cima — faixa verde no topo com o presente, hero de Natal na home, cordão de luzes sob o header, estrelinhas douradas nos títulos de seção (`.section-eyebrow`), três bolas penduradas no canto de cima das páginas internas, luzes no rodapé e os avisos do bônus. Identidade tirada das capas em `materiais/Capas de Natal - Allaser` (fora do repo): marfim, oliva/lima, dourado, vermelho só como detalhe. **Sem neve e sem Papai Noel.** O pedido foi "bem de leve, nada poluído": não acrescentar enfeite sem ele pedir.
- **Fundo do catálogo da home** (pedido do Facure em 09/12/2026: "em vez de deixar completamente branco"): `.home-cursos` ganha um azulejo de motivos pequenos em traço fino (`--natal-padrao`, SVG embutido no CSS). Para o padrão **não passar por baixo de texto**, cada `.course-card` vira peça branca opaca, os títulos de categoria ganham halo branco e há um clarão oval atrás do título do catálogo; faixas brancas no topo e na base fazem o padrão surgir e sumir aos poucos. Sem pseudo-elemento nem `isolation` (não cria contexto de empilhamento na seção). Só o catálogo tem isso — outras áreas brancas, só se ele pedir.
- **O presente**: quem compra qualquer curso no Natal ganha **+6 meses de acesso** (1 ano e meio em vez de 1 ano). O site **só avisa** — na faixa do topo, na hero, acima do catálogo, na página do curso (`lps/generico.html`, só curso pago e que a pessoa ainda não tem) e no resumo do carrinho. **Quem dá o prazo maior é o sistema** (`cursos.allaser.com.br`); não ligar `ATIVO` antes de o sistema estar dando o bônus e desligar quando ele parar. Não há data de fim no site.
- **Prévia**: `/natal` é o painel (um botão liga/desliga o tema só naquele navegador, cookie `allaser_natal_preview`, 30 dias). `?natal=on` / `?natal=off` em qualquer página fazem o mesmo. `noindex`, fora do sitemap. Para derrubar de uma vez as prévias que ficarem ligadas depois do Natal: trocar o nome do cookie em `natal.js` e `natal.html` (foi o que se fez no fim da Black).
- **Escopo**: as mesmas 98 páginas da ALLBLACK (cada uma tem `<script src="/assets/natal.js"></script>` logo depois da linha do `black-friday.js`). LPs de campanha e `oferta.html` ficam de fora. **Página nova precisa das duas linhas.** O `scripts/generate-blog.js` não põe nenhuma delas: se o blog for regerado, reaplicar.
- O script é síncrono no `<head>`, põe `data-natal` (`live` | `preview`) no `<html>` e é ele que pede `assets/natal.css` — só com o tema ligado. Todo o CSS é prefixado por `html[data-natal]`. Se a Black estiver ligada, o Natal não entra (`data-bf` ganha).
- **Elementos que já estão no HTML com `hidden`** e só o CSS do tema mostra: `<section class="natal-hero">` na home e os parágrafos `.natal-presente` (home, `lps/generico.html`, `carrinho.html`). Com o tema desligado ninguém os vê.
- **Hero**: fundo = cenário com a árvore das capas (`assets/images/natal/natal-hero-bg.webp` e `-mobile.webp`, cópias dos "FUNDO-NATAL-…-SEM-TEXTO", sem pessoas). A foto é a original (2024-03-22-allaser-107) com a máscara de transparência que já existia — só recorte da margem e escala (`natal-daiane.webp`). Regras de imagem do `AGENTS.md` valem aqui.
- A faixa do topo é fixa: `--natal-bar-h` (medido pelo JS) desloca o header e tudo que é sticky, com os mesmos ajustes da Black. O cordão de luzes é `::before`/`::after` do `.header`; some nas páginas que têm barra colada no header (abas do Sobre o Laser, leitor da revista).
- **Marco do site sem campanha nenhuma**: tag `site-normal-antes-do-natal` (commit `2826646`). É referência, não é para restaurar por cima: voltar ao normal = `ATIVO = false` + push.
- Fim do Natal: `ATIVO = false` basta. Remoção completa = apagar `assets/natal.*`, `assets/images/natal/`, `natal.html`, a linha de script das páginas, o bloco `.natal-hero` da home e os três `.natal-presente`.

## Pra Claude começando agora

Quando entrar no projeto, faz isto:

```bash
# entender o que mudou recentemente
git log --oneline -15

# estado atual
git status

# ver tarefas pendentes priorizadas
gh issue list --label priority:high
gh issue list                            # todas as abertas
```

Lê esses arquivos primeiro pra contexto:
1. Este `CLAUDE.md` (já está fazendo)
2. `index.html` (entender o estilo e padrões)
3. `assets/shared.css` (tokens visuais)
4. `assets/components.js` (estrutura do header/footer compartilhada)
5. `admin/_auth.php` (se for mexer no admin)

Mantenha este `CLAUDE.md` atualizado quando:
- Concluir uma página (mover de 🔲 pra ✅ na tabela acima)
- Tomar decisão arquitetural nova (adicionar em "Decisões")
- Descobrir gotcha novo (adicionar em "Gotchas")
- Adicionar/remover dependência externa
