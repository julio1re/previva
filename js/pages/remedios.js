/* Previva — página de remédios: filtro por tipo + seção de multifásicas */
(function () {
  "use strict";

  var remedios = window.PREVIVA_REMEDIOS;
  var estado = "todos";

  var tipos = Array.from(new Set(remedios.map(function (r) { return r.tipo; })));
  var boxFiltros = document.getElementById("filtros-tipo");
  boxFiltros.innerHTML = '<button data-f="todos" class="on" aria-pressed="true">todos (' + remedios.length + ")</button>" +
    tipos.map(function (t) {
      var n = remedios.filter(function (r) { return r.tipo === t; }).length;
      return '<button data-f="' + window.esc(t) + '" aria-pressed="false">' + window.esc(t) + " (" + n + ")</button>";
    }).join("");

  var elLista = document.getElementById("lista");
  var elContagem = document.getElementById("contagem");

  function renderizar() {
    var lista = estado === "todos" ? remedios : remedios.filter(function (r) { return r.tipo === estado; });
    elContagem.textContent = lista.length + " de " + remedios.length + " produtos";
    elLista.innerHTML = lista.map(function (r) {
      var m = window.getMetodo(r.metodoSlug);
      return (
        '<article class="remedio rv">' +
        "<div>" +
        "<h3>" + window.esc(r.nome) + "</h3>" +
        '<p class="fab">' + window.esc(r.fabricante) + "</p>" +
        '<div class="selos">' +
        '<span class="selo">' + window.esc(r.tipo) + "</span>" +
        (r.destaque ? '<span class="selo eventual">' + window.esc(r.destaque.split("—")[0].trim()) + "</span>" : "") +
        (r.sus ? '<span class="selo sus">SUS</span>' : "") +
        "</div>" +
        "</div>" +
        "<div>" +
        '<p class="comp">' + window.escNegrito(r.composicao) + "</p>" +
        '<p class="nota">' + window.esc(r.detalhe) + "</p>" +
        (m ? '<p style="margin-top:.45rem"><a class="plink" style="font-family:var(--mono);font-size:.72rem;text-transform:uppercase;letter-spacing:.1em;color:var(--acento);text-decoration:none" href="metodo.html?metodo=' + window.esc(m.slug) + '">sobre o método ' + window.esc(m.nome) + " →</a></p>" : "") +
        "</div>" +
        "</article>"
      );
    }).join("");
    window.revelar(elLista);
  }

  boxFiltros.addEventListener("click", function (ev) {
    var b = ev.target.closest("button");
    if (!b) return;
    estado = b.getAttribute("data-f");
    window.marcarBotoes(boxFiltros, function (x) { return x === b; });
    renderizar();
  });

  window.montarTopo("remedios");
  window.montarRodape();
  window.instalarTrilhaLeitura();
  renderizar();
  window.revelar(document); // texto, destaque e filtros
})();
