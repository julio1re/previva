/* Previva — comparador: até 4 métodos em colunas */
(function () {
  "use strict";

  var MAXIMO = 4;
  var escolhidos = [];
  var metodos = window.metodosOrdenados();
  var elSeletor = document.getElementById("seletor");
  var elZona = document.getElementById("zona");

  var elAviso = document.getElementById("aviso-limite");

  elSeletor.innerHTML = metodos.map(function (m) {
    return '<button type="button" data-f="' + window.esc(m.slug) + '">' + window.esc(m.nome) + "</button>";
  }).join("");

  // só troca o estado dos botões (sem recriar), para não perder o foco do teclado
  function atualizarSeletor() {
    var cheio = escolhidos.length >= MAXIMO;
    window.marcarBotoes(elSeletor, function (b) { return escolhidos.indexOf(b.getAttribute("data-f")) >= 0; });
    elSeletor.querySelectorAll("button").forEach(function (b) {
      b.disabled = cheio && escolhidos.indexOf(b.getAttribute("data-f")) < 0;
    });
    elAviso.textContent = escolhidos.length + " de " + MAXIMO + " selecionados" +
      (cheio ? " — desmarque um para trocar" : "");
  }

  function cel(v) { return "<td>" + (v == null || v === "" ? "—" : v) + "</td>"; }

  function renderizarZona() {
    if (!escolhidos.length) {
      elZona.innerHTML = '<p class="lede" style="border-top:2px solid var(--tinta);padding-top:1.2rem">Nenhum método selecionado — clique nos botões acima.</p>';
      return;
    }
    var cols = escolhidos.map(window.getMetodo);

    function linha(rotulo, fn) {
      return "<tr><td class=\"nome\">" + rotulo + "</td>" + cols.map(fn).map(cel).join("") + "</tr>";
    }

    elZona.innerHTML =
      '<div class="tabela-env"><table class="tabela">' +
      "<thead><tr><th scope=\"col\">Critério</th>" + cols.map(function (m) {
        return '<th scope="col"><a href="metodo.html?metodo=' + m.slug + '" style="text-decoration:none">' + window.esc(m.nome) + " →</a></th>";
      }).join("") + "</tr></thead><tbody>" +
      linha("Eficácia — uso comum", function (m) {
        return m.eficaciaUsoComum == null ? window.txtEficacia(m) : "<b><span class='num'>" + window.fmtPct(m.eficaciaUsoComum) + "%</span></b>";
      }) +
      linha("Eficácia — uso perfeito", function (m) {
        return m.eficaciaPerfeita == null ? "—" : "<span class='num'>" + window.fmtPct(m.eficaciaPerfeita) + "%</span>";
      }) +
      linha("Duração", function (m) { return window.esc(m.duracaoTexto); }) +
      linha("Hormonal?", function (m) { return m.hormonal ? "Sim" : "Não"; }) +
      linha("Protege de IST", function (m) { return m.protegeIST ? "<b>Sim</b>" : "Não"; }) +
      linha("Uso contínuo", function (m) { return m.usoContinuo ? "Sim" : m.slug === "emergencia" ? "Não, só depois da relação" : "Não, só na relação"; }) +
      linha("Requer receita", function (m) { return m.requisitaReceita ? "Sim" : "Não"; }) +
      linha("Grátis no SUS", function (m) { return m.disponivelSUS ? "<b>Sim</b>" : "Não"; }) +
      linha("Custo", function (m) { return window.esc(m.custoTexto); }) +
      "</tbody></table></div>";
  }

  elSeletor.addEventListener("click", function (ev) {
    var b = ev.target.closest("button");
    if (!b) return;
    var slug = b.getAttribute("data-f");
    if (escolhidos.indexOf(slug) >= 0) {
      escolhidos = escolhidos.filter(function (s) { return s !== slug; });
    } else if (escolhidos.length < MAXIMO) {
      escolhidos.push(slug);
    }
    atualizarSeletor();
    renderizarZona();
  });

  window.montarTopo("comparar");
  window.montarRodape();
  window.instalarTrilhaLeitura();
  atualizarSeletor();
  renderizarZona();
  window.revelar(document);
})();
