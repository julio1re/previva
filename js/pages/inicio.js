/* Previva — página inicial: grade filtrável, tabela de eficácia e destaques */
(function () {
  "use strict";

  var metodos = window.metodosOrdenados();

  /* ---------- filtros ---------- */
  var filtroAtual = "todos";
  var filtros = window.FILTROS_METODOS;
  var boxFiltros = document.getElementById("filtros");
  boxFiltros.innerHTML = filtros.map(function (f) {
    return '<button data-f="' + f.id + '"' + (f.id === "todos" ? ' class="on"' : "") + ' aria-pressed="' + (f.id === "todos") + '">' + f.label + "</button>";
  }).join("");

  boxFiltros.addEventListener("click", function (ev) {
    var b = ev.target.closest("button");
    if (!b) return;
    filtroAtual = b.getAttribute("data-f");
    window.marcarBotoes(boxFiltros, function (x) { return x === b; });
    renderizar(true);
  });

  /* ---------- grade ---------- */
  var grade = document.getElementById("grade-metodos");
  var contagem = document.getElementById("contagem-metodos");

  function renderizar(anima) {
    var def = filtros.filter(function (f) { return f.id === filtroAtual; })[0];
    var lista = metodos.filter(def.test);
    grade.innerHTML = lista.map(window.cartaoMetodo).join("");
    contagem.textContent = "mostrando " + lista.length + " de " + metodos.length + " métodos";
    window.revelar(grade);
  }

  renderizar(false);

  /* ---------- tabela de eficácia honesta ---------- */
  var linhas = [
    ["pilula-combinada", "Pílula combinada", "Lembra todos os dias, no horário"],
    ["minipilula", "Minipílula", "Todos os dias, margem de só 3 horas na do SUS"],
    ["injecao", "Injeção", "A cada mês ou 12 semanas"],
    ["anel-vaginal", "Anel vaginal", "Troca 1× por mês"],
    ["adesivo", "Adesivo", "Troca 1× por semana"],
    ["diu-cobre", "DIU de cobre", "Ninguém — 10 anos de uma vez"],
    ["diu-hormonal", "DIU hormonal", "Ninguém — 5 anos de uma vez"],
    ["implante", "Implante", "Ninguém — 3 anos de uma vez"],
    ["camisinha-masculina", "Camisinha externa", "Em toda relação"],
    ["camisinha-feminina", "Camisinha interna", "Em toda relação"],
    ["diafragma", "Diafragma + espermicida", "Em toda relação"],
    ["sintotermico", "MEF sintotérmico", "Medição e registro diários"],
    ["dias-fixos", "Dias fixos (colar)", "Contagem a cada ciclo"],
  ];
  var tb = document.getElementById("tabela-eficacia");
  tb.innerHTML = linhas.map(function (l) {
    var m = window.getMetodo(l[0]);
    return "<tr><td class=\"nome\">" + window.esc(m.nome) + "</td>" +
      "<td><span class=\"num\">" + window.fmtPct(m.eficaciaPerfeita) + "%</span></td>" +
      "<td><b><span class=\"num\">" + window.fmtPct(m.eficaciaUsoComum) + "%</span></b></td>" +
      "<td>" + window.esc(l[2]) + "</td></tr>";
  }).join("");

  /* ---------- destaques de estudos ---------- */
  var destaques = window.PREVIVA_ESTUDOS.filter(function (e) { return e.ano >= 2023; }).slice(0, 5);
  document.getElementById("lista-destaque").innerHTML = destaques.map(function (e) {
    return (
      '<article class="estudo rv">' +
      '<p class="meta"><span class="ano">' + e.ano + "</span><span>" + window.esc(e.revista) + "</span><span>" + window.esc(e.tipo) + "</span></p>" +
      "<h3>" + window.esc(e.titulo) + "</h3>" +
      '<p class="sintese">' + window.esc(e.sintese) + "</p>" +
      '<p style="margin-top:.4rem"><a class="plink" target="_blank" rel="noopener" href="' + window.esc(e.url) + '">abrir no PubMed ↗</a></p>' +
      "</article>"
    );
  }).join("");

  /* ---------- efeitos ---------- */
  window.montarTopo("inicio");
  window.montarRodape();
  window.instalarTrilhaLeitura();
  window.revelar(document);
})();
