/* Previva — renderizador das páginas-guia (SOS / Gravidez / Acesso)
   Lê window.PREVIVA_GUIA[body data-guia] e monta a página inteira
   dentro de #guia-raiz. Mesma arquitetura das demais páginas. */
(function () {
  "use strict";

  var G = window.PREVIVA_GUIA || {};
  var chave = document.body.getAttribute("data-guia");
  var pag = G[chave];
  var raiz = document.getElementById("guia-raiz");

  if (!pag || !raiz) return;

  var PAGINAS = { emergencia: "emergencia.html", gravidez: "gravidez.html", acesso: "acesso.html", inicio: "index.html" };

  function num2(i) {
    return String(i + 1).padStart(2, "0");
  }

  function tituloComEm(html) {
    // html contém no máximo um par de <em>…</em> (dados controlados)
    var m = html.split(/<\/?em>/);
    if (m.length < 3) return window.esc(html);
    return window.esc(m[0]) + "<em>" + window.esc(m[1]) + "</em>" + window.esc(m.slice(2).join(""));
  }

  function pontos(ps, tom) {
    return '<ul class="g-pontos">' + ps.map(function (p) {
      return "<li>" + window.esc(p) + "</li>";
    }).join("") + "</ul>";
  }

  function card(it, i) {
    var tom = it.tom || "claro";
    var topo = (it.selo || it.num)
      ? '<p class="g-card-topo"><span class="g-selo ' + tom + '">' + window.esc(it.selo || it.num) + "</span>" +
        (it.selo && it.num ? '<span class="g-card-num">' + window.esc(it.num) + "</span>" : "") + "</p>"
      : "";
    return '<article class="g-card rv ' + tom + '">' + topo +
      "<h3>" + window.esc(it.titulo) + "</h3>" +
      (it.texto ? "<p>" + window.esc(it.texto) + "</p>" : "") +
      (it.pontos && it.pontos.length ? pontos(it.pontos) : "") +
      (it.nota ? '<p class="g-nota">' + window.esc(it.nota) + "</p>" : "") +
      "</article>";
  }

  function secao(s, i) {
    // o alerta já traz número e título dentro da própria caixa
    var cab = s.tipo === "alerta" ? "" :
      '<div class="g-cab rv"><h2 class="kicker"><b>' + num2(i) + '</b> · ' + window.esc(s.titulo) + "</h2>" +
      (s.sub ? '<p class="g-sub">' + window.esc(s.sub) + "</p>" : "") + "</div>";
    var corpo = "";

    if (s.tipo === "cards") {
      corpo = '<div class="g-grade">' + s.itens.map(function (it, j) {
        it.num = num2(j);
        return card(it, j);
      }).join("") + "</div>";
    }

    if (s.tipo === "timeline") {
      corpo = '<ol class="g-linha">' + s.itens.map(function (it) {
        return '<li class="rv"><span class="g-ponto" aria-hidden="true"></span>' +
          '<div class="g-linha-topo"><span class="g-quando">' + window.esc(it.quando) + "</span>" +
          (it.marca ? '<span class="g-marca">' + window.esc(it.marca) + "</span>" : "") + "</div>" +
          "<h3>" + window.esc(it.titulo) + "</h3><p>" + window.esc(it.texto) + "</p></li>";
      }).join("") + "</ol>";
    }

    if (s.tipo === "passos") {
      corpo = '<div class="g-passos">' + s.itens.map(function (p, j) {
        return '<div class="g-passo rv"><span class="g-passo-num">' + num2(j) + "</span>" +
          '<div><h3>' + window.esc(p.titulo) + "</h3><p>" + window.esc(p.texto) + "</p></div></div>";
      }).join("") + "</div>";
    }

    if (s.tipo === "lista") {
      corpo = '<ul class="g-lista">' + s.itens.map(function (t) {
        return '<li class="rv"><span aria-hidden="true">→</span><p>' + window.esc(t) + "</p></li>";
      }).join("") + "</ul>";
    }

    if (s.tipo === "fatos") {
      corpo = '<div class="g-grade g-grade-2">' + s.itens.map(function (f) {
        return '<div class="g-fato rv"><h3>' + window.esc(f.titulo) + "</h3><p>" + window.esc(f.texto) + "</p>" +
          (f.rodape ? '<p class="g-rodape-fato">' + window.esc(f.rodape) + "</p>" : "") + "</div>";
      }).join("") + "</div>";
    }

    if (s.tipo === "alerta") {
      corpo =
        '<div class="g-alerta rv"><p class="g-alerta-kicker"><b>' + num2(i) + '</b> · PRESTE ATENÇÃO</p>' +
        "<h2>" + window.esc(s.titulo) + "</h2>" +
        (s.texto ? "<p class=\"g-alerta-texto\">" + window.esc(s.texto) + "</p>" : "") +
        (s.itens ? '<ul class="g-alerta-lista">' + s.itens.map(function (t) {
          return "<li>" + window.esc(t) + "</li>";
        }).join("") + "</ul>" : "") +
        "</div>";
    }

    if (s.tipo === "tabela") {
      corpo =
        '<div class="g-tabela-env rv"><table class="g-tabela"><thead><tr>' +
        s.colunas.map(function (c) { return "<th>" + window.esc(c) + "</th>"; }).join("") +
        "</tr></thead><tbody>" +
        s.linhas.map(function (l) {
          return "<tr>" + l.map(function (c, j) {
            return j === 0 ? "<th>" + window.esc(c) + "</th>" : "<td>" + window.esc(c) + "</td>";
          }).join("") + "</tr>";
        }).join("") + "</tbody></table></div>" +
        (s.nota ? '<p class="g-nota-tabela">' + window.esc(s.nota) + "</p>" : "");
    }

    if (s.tipo === "ctas") {
      corpo = '<div class="g-ctas">' + s.itens.map(function (c) {
        var href;
        if (c.metodo) href = "metodo.html?metodo=" + encodeURIComponent(c.destino);
        else href = PAGINAS[c.destino] || "index.html";
        return '<a class="g-cta rv" href="' + href + '">' + window.esc(c.label) + "<span aria-hidden=\"true\"> →</span></a>";
      }).join("") + "</div>";
    }

    return '<section id="' + window.esc(s.id) + '" class="g-secao">' + cab + corpo + "</section>";
  }

  /* ---------- montagem ---------- */

  var html = "";

  // herói
  html +=
    '<section class="g-heroi volte">' +
    '<p class="kicker rv"><b>PREVIVA</b> · ' + window.esc(pag.kicker) + "</p>" +
    '<h1 class="rv" style="--d:.06s">' + tituloComEm(pag.titulo) + "</h1>" +
    '<p class="lede rv" style="--d:.12s">' + window.esc(pag.lede) + "</p>";

  if (pag.agora) {
    html +=
      '<div class="g-agora rv" style="--d:.2s"><h2 class="g-agora-kicker">' + window.esc(pag.agora.titulo) + "</h2>" +
      '<div class="g-agora-grade">' + pag.agora.itens.map(function (p, i) {
        return '<div><span class="g-passo-num">' + num2(i) + "</span><h3>" + window.esc(p.titulo) + "</h3><p>" + window.esc(p.texto) + "</p></div>";
      }).join("") + "</div></div>";
  }
  html += "</section>";

  // seções
  html += '<div class="g-corpo">' + pag.secoes.map(secao).join("");

  // FAQ
  html +=
    '<section id="faq" class="g-secao"><div class="g-cab rv"><p class="kicker"><b>' + num2(pag.secoes.length) + '</b> · PERGUNTAS DIRETAS</p>' +
    '<h2 class="g-faq-titulo">O que todo mundo pergunta</h2></div>' +
    '<div class="g-faq">' + pag.faq.map(function (f) {
      return "<details class=\"rv\"><summary>" + window.esc(f.p) + "</summary><p>" + window.esc(f.r) + "</p></details>";
    }).join("") + "</div></section>";

  // fontes + colofão de segurança
  html +=
    '<section class="g-secao"><h2 class="kicker rv"><b>§</b> · FONTES OFICIAIS</h2>' +
    '<ul class="g-fontes rv">' + pag.fontes.map(function (f) {
      return "<li>· " + window.esc(f) + "</li>";
    }).join("") + "</ul>" +
    '<div class="g-seguranca rv"><p>Conteúdo informativo baseado em fontes oficiais — não substitui consulta. Em emergência de saúde, procure UPA ou pronto-socorro.</p>' +
    '<div><a class="g-ligacao" href="tel:192">SAMU 192</a><a class="g-ligacao" href="tel:136">Ouvidoria SUS 136</a></div></div>' +
    "</section></div>";

  raiz.innerHTML = html;

  window.montarTopo(chave === "emergencia" ? "sos" : chave);
  window.montarRodape();
  window.instalarTrilhaLeitura();
  window.revelar(document);
  window.scrollTo(0, 0);
})();
