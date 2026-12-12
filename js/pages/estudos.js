/* Previva — base de estudos: busca sólida + filtros combinados (ano, revista, tipo, método) */
(function () {
  "use strict";

  var estudos = (window.PREVIVA_ESTUDOS || []).slice().sort(function (a, b) {
    return b.ano - a.ano || a.titulo.localeCompare(b.titulo);
  });

  var estado = { busca: "", ano: "todos", revista: "todos", tipo: "todos", metodo: "todos" };

  var elBusca = document.getElementById("busca");
  var elAno = document.getElementById("filtro-ano");
  var elRevista = document.getElementById("filtro-revista");
  var elTipo = document.getElementById("filtro-tipo");
  var elMetodo = document.getElementById("filtro-metodo");
  var elLista = document.getElementById("lista");
  var elContagem = document.getElementById("contagem");

  /* popula selects a partir dos dados */
  function opcoes(valores, tudo) {
    return '<option value="todos">' + tudo + "</option>" +
      valores.map(function (v) { return '<option value="' + window.esc(v) + '">' + window.esc(v) + "</option>"; }).join("");
  }

  var anos = Array.from(new Set(estudos.map(function (e) { return e.ano; }))).sort().reverse();
  var revistas = Array.from(new Set(estudos.map(function (e) { return e.revista; }))).sort(function (a, b) { return a.localeCompare(b); });
  var tipos = Array.from(new Set(estudos.map(function (e) { return e.tipo; }))).sort(function (a, b) { return a.localeCompare(b); });

  document.getElementById("anos-estudos").textContent = anos[anos.length - 1] + "–" + anos[0];

  elAno.innerHTML = opcoes(anos.map(String), "todos os anos");
  elRevista.innerHTML = opcoes(revistas, "todas as revistas");
  elTipo.innerHTML = opcoes(tipos, "todos os tipos");

  var nomes = window.PREVIVA_METODOS.map(function (m) { return { s: m.slug, n: m.nome }; })
    .sort(function (a, b) { return a.n.localeCompare(b.n); });
  elMetodo.innerHTML = '<button data-f="todos" class="on" aria-pressed="true">todos os métodos</button>' +
    nomes.map(function (m) { return '<button data-f="' + m.s + '" aria-pressed="false">' + window.esc(m.n) + "</button>"; }).join("");

  /* normalização para busca: sem acento, minúscula — igual ao resto do site */
  function norm(s) {
    return String(s || "").toLowerCase()
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }

  function renderizar() {
    var q = norm(estado.busca.trim());
    var termos = q ? q.split(/\s+/).filter(Boolean) : [];

    var lista = estudos.filter(function (e) {
      if (estado.ano !== "todos" && String(e.ano) !== estado.ano) return false;
      if (estado.revista !== "todos" && e.revista !== estado.revista) return false;
      if (estado.tipo !== "todos" && e.tipo !== estado.tipo) return false;
      if (estado.metodo !== "todos" && e.metodos.indexOf(estado.metodo) < 0) return false;
      if (!termos.length) return true;
      var palhete = norm(e.titulo + " " + e.original + " " + e.pmid + " " + e.sintese + " " + e.revista + " " + e.autores + " " +
        e.metodos.map(function (s) { return (window.getMetodo(s) || {}).nome; }).join(" "));
      return termos.every(function (t) { return palhete.indexOf(t) >= 0; }); // busca AND sólida
    });

    elContagem.textContent = lista.length + " de " + estudos.length + " estudos" +
      (estado.metodo !== "todos" ? " · método: " + (window.getMetodo(estado.metodo) || {}).nome : "") +
      (estado.ano !== "todos" ? " · ano: " + estado.ano : "") +
      (estado.revista !== "todos" ? " · revista: " + estado.revista : "") +
      (estado.tipo !== "todos" ? " · tipo: " + estado.tipo : "");

    if (!lista.length) {
      elLista.innerHTML = '<p class="lede" style="border-top:2px solid var(--tinta);padding-top:1.2rem">Nenhum estudo com esses critérios. Tente ampliar a busca ou limpar os filtros.</p>';
      return;
    }

    elLista.innerHTML = lista.map(function (e) {
      return (
        '<article class="estudo">' +
        '<p class="meta"><span class="ano">' + e.ano + "</span><span>" + window.esc(e.revista) + "</span><span>" + window.esc(e.tipo) + "</span></p>" +
        "<h3>" + window.esc(e.titulo) + "</h3>" +
        '<p class="autores"><span lang="en">' + window.esc(e.original) + "</span> · " + window.esc(e.autores) + " · PMID " + window.esc(e.pmid) + "</p>" +
        '<p class="sintese">' + window.esc(e.sintese) + "</p>" +
        '<p style="margin-top:.45rem"><a class="plink" target="_blank" rel="noopener" href="' + window.esc(e.url) + '">abrir no PubMed ↗</a>' +
        e.metodos.map(function (s) {
          var m = window.getMetodo(s);
          return m ? ' · <a class="plink" href="metodo.html?metodo=' + window.esc(m.slug) + '">' + window.esc(m.nome) + " →</a>" : "";
        }).join("") +
        "</p></article>"
      );
    }).join("");

  }

  elBusca.addEventListener("input", function () { estado.busca = this.value; renderizar(); });
  elAno.addEventListener("change", function () { estado.ano = this.value; renderizar(); });
  elRevista.addEventListener("change", function () { estado.revista = this.value; renderizar(); });
  elTipo.addEventListener("change", function () { estado.tipo = this.value; renderizar(); });

  elMetodo.addEventListener("click", function (ev) {
    var b = ev.target.closest("button");
    if (!b) return;
    estado.metodo = b.getAttribute("data-f");
    window.marcarBotoes(elMetodo, function (x) { return x === b; });
    renderizar();
  });

  document.getElementById("limpar").addEventListener("click", function () {
    estado = { busca: "", ano: "todos", revista: "todos", tipo: "todos", metodo: "todos" };
    elBusca.value = ""; elAno.value = "todos"; elRevista.value = "todos"; elTipo.value = "todos";
    window.marcarBotoes(elMetodo, function (x) { return x.getAttribute("data-f") === "todos"; });
    renderizar();
  });

  /* ?metodo=slug na URL já abre filtrado (vindo da página do método) */
  var preFiltro = window.qs("metodo");
  if (preFiltro && window.getMetodo(preFiltro)) {
    estado.metodo = preFiltro;
    window.marcarBotoes(elMetodo, function (x) { return x.getAttribute("data-f") === preFiltro; });
  }

  window.montarTopo("estudos");
  window.montarRodape();
  window.instalarTrilhaLeitura();
  renderizar();
  window.revelar(document); // lede e filtros
})();
