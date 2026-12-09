/* ═══════════════════════════════════════════════════════════════════════
   NATAL ALLASER — chave do tema de Natal

   Mesmo esquema do tema ALLBLACK (assets/black-friday.js): não é cópia do
   site, é uma chave. Com ela ligada, entram a faixa do presente no topo, a
   hero de Natal na home, os enfeites e os avisos do bônus de acesso. As
   cores do site continuam as de sempre — o Natal é claro.

   Carregar SÍNCRONO no <head>: o atributo data-natal já está no <html>
   quando o navegador pinta, e a página não pisca sem o tema.

   COMO LIGAR PARA O PÚBLICO: trocar ATIVO para true, publicar. Fim.
   COMO DESLIGAR:             trocar ATIVO para false, publicar. Fim.

   COMO VER SEM NINGUÉM VER:
     allaser.com.br/natal         → painel que liga a prévia neste navegador
     qualquer página + ?natal=on  → idem
     qualquer página + ?natal=off → desliga

   A prévia vive num cookie do navegador de quem ligou: ninguém mais vê o
   tema enquanto ATIVO for false.

   O PRESENTE: quem compra qualquer curso no Natal ganha 6 meses a mais de
   acesso (1 ano e meio em vez de 1 ano). O site só AVISA; quem dá o prazo
   maior é o sistema (cursos.allaser.com.br). Não ligar ATIVO antes de o
   sistema estar dando o bônus, e desligar quando ele parar.
═══════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  /* ───────────────────────────────────────────────────────────────
     A CHAVE. É a única linha que muda para o Natal entrar no ar
     para todo mundo.
     ─────────────────────────────────────────────────────────────── */
  var ATIVO = false;

  /* Faixa do topo: "Presente de Natal: compre qualquer curso e ganhe
     +6 meses de acesso · Ver cursos". No celular o miolo e o convite somem
     (CSS) e fica "Presente de Natal: +6 meses de acesso", numa linha só.
     A faixa inteira é um link para o catálogo. */
  var FAIXA_LONGA = 'compre qualquer curso e ganhe ';
  var FAIXA_BONUS = '+6 meses de acesso';
  var FAIXA_LINK = '/index#cursos-home';
  var FAIXA_LINK_TXT = 'Ver cursos';

  /* Para encerrar de uma vez as prévias que ficarem ligadas depois do
     Natal, basta trocar o nome do cookie — aqui e em natal.html, que
     precisam ser iguais (foi o que se fez no fim da ALLBLACK). */
  var COOKIE = 'allaser_natal_preview';
  var html = document.documentElement;

  /* ── 1. Decidir o modo (roda no <head>, antes do paint) ────────── */

  function temCookie() {
    return document.cookie.indexOf(COOKIE + '=1') !== -1;
  }

  function gravaCookie(on) {
    // 30 dias ligado; data no passado apaga.
    var exp = on
      ? new Date(Date.now() + 2592000000).toUTCString()
      : 'Thu, 01 Jan 1970 00:00:00 GMT';
    document.cookie = COOKIE + '=' + (on ? '1' : '') +
      ';expires=' + exp + ';path=/;SameSite=Lax';
  }

  var busca = window.location.search || '';
  if (/[?&]natal=on(&|$)/.test(busca)) { gravaCookie(true); }
  else if (/[?&]natal=off(&|$)/.test(busca)) { gravaCookie(false); }

  var modo = ATIVO ? 'live' : (temCookie() ? 'preview' : null);
  if (!modo) return;              // tema desligado: nada daqui pra baixo roda
  // Duas campanhas ao mesmo tempo não existem: se a Black estiver ligada, ela vale.
  if (html.hasAttribute('data-bf')) return;
  html.setAttribute('data-natal', modo);

  var NA_HOME = /^\/(index(\.html)?)?$/.test(window.location.pathname);
  if (NA_HOME) { html.setAttribute('data-natal-home', ''); }

  /* O CSS do tema só é pedido com o tema LIGADO: as páginas não têm <link>
     para ele, então visitante do site normal não baixa nada do Natal.
     document.write, vindo de um script síncrono no <head>, faz o navegador
     tratar a folha como um <link> do próprio HTML (bloqueia a pintura, a
     página já aparece enfeitada). Se um dia este script for carregado com
     async/defer, document.write apagaria a página — daí a checagem e o
     plano B por createElement. */
  if (!document.querySelector('link[href*="/assets/natal.css"]')) {
    var eu = document.currentScript;
    if (document.readyState === 'loading' && eu && !eu.async && !eu.defer) {
      document.write('<link rel="stylesheet" href="/assets/natal.css">');
    } else {
      var folha = document.createElement('link');
      folha.rel = 'stylesheet';
      folha.href = '/assets/natal.css';
      document.head.appendChild(folha);
    }
  }

  /* Na home, a hero de Natal tem duas imagens que são a primeira dobra.
     Pedi-las daqui, do <head>, evita esperar o parser chegar nelas. */
  if (NA_HOME) {
    var retrato = window.matchMedia && window.matchMedia('(max-width:760px)').matches;
    var pre = [
      '/assets/images/natal/natal-daiane.webp',
      '/assets/images/natal/natal-hero-bg' + (retrato ? '-mobile' : '') + '.webp'
    ];
    for (var k = 0; k < pre.length; k++) {
      var l = document.createElement('link');
      l.rel = 'preload'; l.as = 'image'; l.href = pre[k];
      document.head.appendChild(l);
    }
  }

  /* ── 2. Peças do DOM (precisam do body) ───────────────────────── */

  function esc(s) {
    return String(s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  /* Caixa de presente (ícone da faixa). Desenho próprio, em SVG. */
  var PRESENTE =
    '<svg class="natal-bar__ico" viewBox="0 0 24 24" aria-hidden="true">' +
    '<path fill="#c3212b" d="M3.5 11h17v9a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"/>' +
    '<rect x="2" y="7" width="20" height="5" rx="1.3" fill="#d9363f"/>' +
    '<rect x="10.6" y="7" width="2.8" height="15" fill="#f6dc9a"/>' +
    '<path fill="none" stroke="#f6dc9a" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" ' +
    'd="M12 7C10.5 3.2 6.2 3 6.6 5.6 7 7.6 10 7 12 7zm0 0c1.5-3.8 5.8-4 5.4-1.4C17 7.6 14 7 12 7z"/></svg>';

  function faixaTopo() {
    if (document.querySelector('.natal-bar')) return;
    if (!document.body) return;
    var barra = '<a class="natal-bar" href="' + esc(FAIXA_LINK) + '">' + PRESENTE +
      '<span class="natal-bar__txt"><b>Presente de Natal:</b> ' +
      '<span class="natal-bar__longo">' + esc(FAIXA_LONGA) + '</span>' +
      '<strong>' + esc(FAIXA_BONUS) + '</strong></span>' +
      '<span class="natal-bar__link">' + esc(FAIXA_LINK_TXT) + '</span>' +
      '</a>';

    // Primeiro elemento do <body>, FORA de #site-header: components.js faz
    // #site-header.innerHTML = HEADER_HTML e apagaria a faixa se ela
    // estivesse dentro do slot.
    document.body.insertAdjacentHTML('afterbegin', barra);
    medeFaixa();
    var faixa = document.querySelector('.natal-bar');
    if (window.ResizeObserver) { new ResizeObserver(medeFaixa).observe(faixa); }
    else { window.addEventListener('resize', medeFaixa); }
  }

  /* A faixa fica presa no topo; o header gruda logo abaixo, na altura que
     ela tiver (--natal-bar-h, usado em natal.css). Arredonda para baixo:
     assim o header encosta na faixa sem deixar fresta entre os dois. */
  function medeFaixa() {
    var faixa = document.querySelector('.natal-bar');
    if (!faixa) return;
    var h = Math.floor(faixa.getBoundingClientRect().height);
    if (h > 0) { html.style.setProperty('--natal-bar-h', h + 'px'); }
  }

  /* A faixa entra assim que o <body> existe, antes da primeira pintura:
     se entrasse só no DOMContentLoaded, empurraria a página inteira para
     baixo depois de já estar na tela. */
  if (document.body) { faixaTopo(); }
  else if (window.MutationObserver) {
    var esperaBody = new MutationObserver(function () {
      if (document.body) { esperaBody.disconnect(); faixaTopo(); }
    });
    esperaBody.observe(html, { childList: true });
  }

  function etiquetaPreview() {
    if (modo !== 'preview' || document.querySelector('.natal-flag')) return;
    var sep = window.location.search ? '&' : '?';
    document.body.insertAdjacentHTML('beforeend',
      '<div class="natal-flag"><b>PRÉVIA DE NATAL</b>' +
      '<span>só você vê</span>' +
      '<a href="' + window.location.pathname + sep + 'natal=off">desligar</a></div>');
  }

  function monta() {
    // A foto da hero vem com loading="lazy" para não pesar no site normal;
    // com o tema ligado ela é a primeira dobra.
    var foto = document.querySelector('.natal-hero__person');
    if (foto) { foto.loading = 'eager'; }
    faixaTopo();
    etiquetaPreview();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', monta);
  } else {
    monta();
  }
})();
