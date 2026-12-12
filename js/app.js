/* ============================================================
   Previva — utilidades compartilhadas + efeitos próprios
   ============================================================ */
(function () {
  "use strict";

  /* ---------- utilidades ---------- */

  window.esc = function (s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  };

  // Para campos que aceitam negrito: escapa tudo e só então devolve o <b>.
  window.escNegrito = function (s) {
    return window.esc(s).replace(/&lt;(\/?)b&gt;/g, "<$1b>");
  };

  // Estado visual + aria-pressed dos botões de filtro, sempre juntos.
  window.marcarBotoes = function (caixa, ativo) {
    caixa.querySelectorAll("button").forEach(function (b) {
      var on = ativo(b);
      b.classList.toggle("on", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
  };

  window.fmtPct = function (n) {
    if (n == null) return null;
    return String(n).replace(".", ",");
  };

  // Eficácia exibida: para métodos de uso eventual, o selo "eventual"
  // substitui os números — evita comparar maçã com laranja.
  window.txtEficacia = function (m) {
    if (m.emEstudo) return "Em estudo"; // antes do null: em estudo também não tem número
    if (m.eficaciaUsoComum == null) return "Uso eventual";
    return fmtPct(m.eficaciaUsoComum) + "%";
  };

  window.qs = function (chave) {
    return new URLSearchParams(window.location.search).get(chave);
  };

  window.definirTituloSemHistorico = function (t) {
    document.title = t;
    try { window.history.replaceState(null, "", window.location.href); } catch (e) { /* file:// ignora */ }
  };

  /* ---------- revelação em cascata (IntersectionObserver) ---------- */

  var io = null;
  function garantirObservador() {
    if (io) return io;
    if (!("IntersectionObserver" in window)) return null;
    io = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("on");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -30px 0px" });
    return io;
  }

  window.revelar = function (raiz) {
    var obs = garantirObservador();
    var alvos = (raiz || document).querySelectorAll(".rv:not(.on)");
    var i = 0;
    alvos.forEach(function (el) {
      if (!el.style.getPropertyValue("--d")) {
        // atraso em cascata por grupo de irmãos visíveis
        el.style.setProperty("--d", (Math.min(i, 8) * 0.06) + "s");
      }
      // o que já está na tela (ou acima dela) aparece na hora; o resto espera a rolagem
      var topo = el.getBoundingClientRect().top;
      if (!obs || topo < window.innerHeight) el.classList.add("on");
      else obs.observe(el);
      i++;
    });
  };

  // rede de segurança: qualquer .rv estático que a página esqueceu de revelar
  window.addEventListener("load", function () { window.revelar(document); });

  /* ---------- barra de progresso de leitura (assinatura) ---------- */

  window.instalarTrilhaLeitura = function () {
    var barra = document.createElement("div");
    barra.className = "trilha-leitura";
    document.body.appendChild(barra);
    function atualizar() {
      var h = document.documentElement;
      var total = h.scrollHeight - h.clientHeight;
      var p = total > 0 ? (h.scrollTop / total) * 100 : 0;
      barra.style.width = p + "%";
    }
    window.addEventListener("scroll", atualizar, { passive: true });
    window.addEventListener("resize", atualizar);
    atualizar();
  };

  /* ---------- cabeçalho + rodapé montados uma vez ---------- */

  window.montarTopo = function (ativo) {
    var paginas = [
      { id: "sos", href: "emergencia.html", label: "E agora?" },
      { id: "inicio", href: "index.html", label: "Métodos" },
      { id: "gravidez", href: "gravidez.html", label: "Gravidez" },
      { id: "acesso", href: "acesso.html", label: "Acesso &amp; SUS" },
      { id: "estudos", href: "estudos.html", label: "Estudos" },
      { id: "remedios", href: "remedios.html", label: "Remédios" },
      { id: "comparar", href: "comparar.html", label: "Comparar" },
      { id: "assistente", href: "assistente.html", label: "Assistente" },
    ];
    var topo = document.createElement("header");
    topo.className = "topo";
    topo.innerHTML =
      '<div class="topo-in">' +
      '<a class="logotipo" href="index.html">Previva</a>' +
      '<nav aria-label="principal"><ul class="menu" id="menu-principal">' +
      paginas.map(function (p) {
        return '<li><a href="' + p.href + '"' + (p.id === ativo ? ' class="ativo" aria-current="page"' : "") + ">" + p.label + "</a></li>";
      }).join("") +
      "</ul></nav>" +
      '<button class="btn-hamburguer" aria-expanded="false" aria-controls="menu-principal">menu</button>' +
      "</div>";
    var ref = document.querySelector("main");
    document.body.insertBefore(topo, ref);

    // atalho de teclado para pular o menu
    var pular = document.createElement("a");
    pular.className = "pular";
    pular.href = "#conteudo";
    pular.textContent = "Pular para o conteúdo";
    ref.setAttribute("tabindex", "-1");
    document.body.insertBefore(pular, topo);

    var btn = topo.querySelector(".btn-hamburguer");
    var menu = topo.querySelector(".menu");
    btn.addEventListener("click", function () {
      var aberto = menu.classList.toggle("aberto");
      btn.setAttribute("aria-expanded", aberto ? "true" : "false");
    });
    topo.addEventListener("keydown", function (ev) {
      if (ev.key !== "Escape" || !menu.classList.contains("aberto")) return;
      menu.classList.remove("aberto");
      btn.setAttribute("aria-expanded", "false");
      btn.focus();
    });
  };

  window.montarRodape = function () {
    var rod = document.createElement("footer");
    rod.className = "rodape";
    rod.innerHTML =
      '<div class="rodape-in">' +
      "<div>" +
      '<a class="logotipo" href="index.html">Previva</a>' +
      '<p class="aviso">Guia informativo de métodos contraceptivos femininos e masculinos, medicamentos e pesquisa científica. Conteúdo educativo — não substitui consulta com profissional de saúde e não vende nada.</p>' +
      "</div>" +
      "<div><h2>Navegar</h2><ul>" +
      '<li><a href="emergencia.html">E agora? (SOS)</a></li>' +
      '<li><a href="index.html">Todos os métodos</a></li>' +
      '<li><a href="gravidez.html">Primeiros dias de gravidez</a></li>' +
      '<li><a href="acesso.html">Acesso &amp; SUS</a></li>' +
      '<li><a href="estudos.html">Base de estudos</a></li>' +
      '<li><a href="remedios.html">Remédios e marcas</a></li>' +
      '<li><a href="assistente.html">Assistente de escolha</a></li>' +
      "</ul></div>" +
      "<div><h2>Fontes oficiais</h2><ul>" +
      '<li><a href="https://www.gov.br/saude" target="_blank" rel="noopener">Ministério da Saúde</a></li>' +
      '<li><a href="https://www.cdc.gov/contraception/index.html" target="_blank" rel="noopener">CDC — Contraception</a></li>' +
      '<li><a href="https://www.who.int/health-topics/contraception" target="_blank" rel="noopener">OMS — Contraception</a></li>' +
      "</ul></div>" +
      "</div>" +
      '<div class="colofao"><span>Sem cookies, sem rastreamento, sem anúncios</span><span>Última revisão: dezembro de 2026</span></div>';
    document.body.appendChild(rod);
  };

  /* ---------- cartão de método (usado por várias páginas) ---------- */

  window.cartaoMetodo = function (m) {
    var selos = [];
    if (m.protegeIST) selos.push('<span class="selo ist">Protege de IST</span>');
    if (m.disponivelSUS) selos.push('<span class="selo sus">SUS</span>');
    if (m.emEstudo) selos.push('<span class="selo em-estudo">Em estudo</span>');
    else if (m.eficaciaUsoComum == null) selos.push('<span class="selo eventual">Uso eventual</span>');

    var pct = m.emEstudo
      ? '<small>eficácia</small><span class="num">Em estudo</span>'
      : m.eficaciaUsoComum == null
      ? '<small>contracepção</small><span class="num">Emergência</span>'
      : '<small>uso comum</small><span class="num">' + esc(fmtPct(m.eficaciaUsoComum)) + "%</span>";

    return (
      '<a class="card rv" href="metodo.html?metodo=' + esc(m.slug) + '">' +
      // alt vazio: o nome já está no título do cartão, logo abaixo
      "<figure><img src=\"" + esc(m.imagem) + '" alt="" loading="lazy"></figure>' +
      '<div class="card-corpo">' +
      "<h3>" + esc(m.nome) + "</h3>" +
      (selos.length ? '<p class="selos-linha">' + selos.join("") + "</p>" : "") +
      '<p class="resumo">' + esc(m.resumo) + "</p>" +
      '<div class="card-pe"><span class="pct">' + pct + "</span>" +
      '<span class="seta" aria-hidden="true">→</span></div>' +
      "</div></a>"
    );
  };
})();
