/* Previva — página de detalhe do método (data-driven por ?metodo=slug) */
(function () {
  "use strict";

  var slug = window.qs("metodo");
  var m = slug ? window.getMetodo(slug) : null;
  var raiz = document.getElementById("conteudo");

  if (!m) {
    raiz.innerHTML =
      '<div class="volte secao"><p class="kicker">ERRO 404 · MÉTODO NÃO ENCONTRADO</p>' +
      '<h1 class="display" style="font-size:clamp(1.8rem,4vw,2.6rem);margin:.6rem 0 1.2rem">Esse método não está no registro.</h1>' +
      '<p class="lede" style="margin-bottom:1.4rem">Volte ao guia e escolha entre os 24 métodos mapeados.</p>' +
      '<a class="btn" href="index.html">← ver todos os métodos</a></div>';
    window.montarTopo(null); window.montarRodape();
    return;
  }

  document.title = m.nome + " — Previva";

  var selos = [];
  if (m.protegeIST) selos.push('<span class="selo ist">Protege de IST</span>');
  if (m.disponivelSUS) selos.push('<span class="selo sus">Gratuito no SUS</span>');
  else selos.push('<span class="selo">Fora do SUS</span>');
  if (m.requisitaReceita) selos.push('<span class="selo">Requer receita</span>');
  else selos.push('<span class="selo">Sem receita</span>');
  if (m.hormonal) selos.push('<span class="selo">Hormonal</span>');
  else selos.push('<span class="selo">Não hormonal</span>');
  if (m.emEstudo) selos.push('<span class="selo em-estudo">Em estudo clínico</span>');
  else if (m.eficaciaUsoComum == null) selos.push('<span class="selo eventual">Uso eventual</span>');

  var bloqueios = m.emEstudo
    ? '<div class="eficacia-blocos"><div class="bl"><div class="n" style="font-size:1.5rem">Em estudo</div><small>ainda sem número de eficácia</small></div></div>'
    : m.eficaciaUsoComum == null
    ? '<div class="eficacia-blocos"><div class="bl"><div class="n" style="font-size:1.5rem">Eventual</div><small>método de emergência</small></div>' +
      '<div class="bl"><div class="n" style="font-size:1.5rem">5 dias</div><small>janela máxima de ação</small></div></div>'
    : '<div class="eficacia-blocos"><div class="bl"><div class="n' + (m.categoria === "masculino" ? " masc" : "") + '">' + window.fmtPct(m.eficaciaUsoComum) + '%</div><small>uso comum (vida real)</small></div>' +
      '<div class="bl"><div class="n" style="color:var(--tinta-2)">' + window.fmtPct(m.eficaciaPerfeita) + '%</div><small>uso perfeito (sem erros)</small></div></div>';

  var remedios = window.getRemediosPorMetodo(m.slug);
  var estudos = window.PREVIVA_ESTUDOS.filter(function (e) { return e.metodos.indexOf(m.slug) >= 0; });

  var related = (m.relacionados || []).map(window.getMetodo).filter(Boolean);

  raiz.innerHTML =
    '<article class="detalhe">' +
    '<div class="volte detalhe-topo">' +
    "<div>" +
    '<a class="kicker" href="index.html" style="text-decoration:none">← <b>' + (m.categoria === "masculino" ? "MASCULINO" : "FEMININO") + "</b> · FICHA COMPLETA</a>" +
    "<h1>" + window.esc(m.nome) + "</h1>" +
    '<div class="selos-linha">' + selos.join("") + "</div>" +
    '<p class="lede">' + window.esc(m.resumo) + "</p>" +
    bloqueios +
    '<dl class="ficha-grid" style="display:grid;gap:.7rem">' +
    ficha("Duração", m.duracaoTexto) +
    ficha("Custo", m.custoTexto) +
    ficha("Começa a proteger", m.inicioEfeito) +
    "</dl>" +
    "</div>" +
    '<div><img src="' + window.esc(m.imagem) + '" alt="' + window.esc(m.nome) + '"></div>' +
    "</div>" +

    '<div class="letreiro" aria-hidden="true"><div class="letreiro-trilha">' +
    letreiroDoMetodo(m) +
    "</div></div>" +

    '<section class="secao volte">' +
    '<div class="blocos-2col">' +
    '<div class="rv"><p class="kicker" style="margin-bottom:.7rem"><b>COMO FUNCIONA</b></p><p>' + window.esc(m.comoFunciona) + "</p></div>" +
    '<div class="rv" style="--d:.08s"><p class="kicker" style="margin-bottom:.7rem"><b>COMO SE USA</b></p><p>' + window.esc(m.comoUsa) + "</p></div>" +
    "</div>" +
    "</section>" +

    '<section class="secao volte">' +
    '<div class="secao-cab"><div><p class="kicker"><b>+ · LADOS</b></p><h2>O que esperar</h2></div></div>' +
    '<div class="blocos-3col">' +
    '<div class="lista rv"><h3>Efeitos possíveis</h3>' + listaHtml(m.efeitosColaterais) + "</div>" +
    '<div class="lista verde rv" style="--d:.07s"><h3>Vantagens</h3>' + listaHtml(m.vantagens) + "</div>" +
    '<div class="lista rv" style="--d:.14s"><h3>Desvantagens</h3>' + listaHtml(m.desvantagens) + "</div>" +
    "</div>" +
    (m.atencoes && m.atencoes.length
      ? '<div class="alerta rv"><p class="kicker" style="margin-bottom:.4rem"><b>ATENÇÃO</b></p><ul>' +
        m.atencoes.map(function (a) { return "<li>" + window.esc(a) + "</li>"; }).join("") + "</ul></div>"
      : "") +
    "</section>" +

    (remedios.length
      ? '<section class="secao volte"><div class="secao-cab"><div><p class="kicker"><b>REMÉDIOS</b></p><h2>Produtos deste método no Brasil</h2></div>' +
        '<a class="mais" href="remedios.html">todos os remédios →</a></div>' +
        remedios.map(function (r) {
          return '<div class="remedio rv"><div><h3>' + window.esc(r.nome) + '</h3><p class="fab">' + window.esc(r.fabricante) + " · " + window.esc(r.tipo) + "</p></div>" +
            '<div><p class="comp">' + window.escNegrito(r.composicao) + "</p><p class=\"nota\">" + window.esc(r.detalhe) + "</p></div></div>";
        }).join("") +
        "</section>"
      : "") +

    '<section class="secao volte faq">' +
    '<div class="secao-cab"><div><p class="kicker"><b>FAQ</b></p><h2>Perguntas comuns</h2></div></div>' +
    m.faq.map(function (f, i) {
      return "<details" + (i === 0 ? " open" : "") + ' class="rv"><summary>' + window.esc(f.pergunta) + "</summary><p>" + window.esc(f.resposta) + "</p></details>";
    }).join("") +
    "</section>" +

    '<section class="secao volte">' +
    '<div class="secao-cab"><div><p class="kicker"><b>FONTES</b></p><h2>Onde isso veio</h2></div></div>' +
    '<ul class="fontes rv">' +
    m.fontes.map(function (f) {
      return "<li><p><b>" + window.esc(f.nome) + "</b> — <span>" + window.esc(f.detalhe) + "</span></p></li>";
    }).join("") +
    "</ul>" +
    (estudos.length
      ? '<p class="kicker" style="margin:1.6rem 0 .4rem"><b>ESTUDOS VINCULADOS</b> · ' + estudos.length + " NA BASE</p>" +
        '<div class="rv">' + estudos.slice(0, 4).map(function (e) {
          return '<div class="estudo"><p class="meta"><span class="ano">' + e.ano + "</span><span>" + window.esc(e.revista) + "</span><span>" + window.esc(e.tipo) + "</span></p>" +
            "<h3>" + window.esc(e.titulo) + "</h3>" +
            '<p style="margin-top:.35rem"><a class="plink" target="_blank" rel="noopener" href="' + window.esc(e.url) + '">abrir no PubMed ↗</a> · <a class="plink" href="estudos.html?metodo=' + window.esc(m.slug) + '">ver na base →</a></p></div>';
        }).join("") + "</div>"
      : "") +
    "</section>" +

    (related.length
      ? '<section class="secao volte"><div class="secao-cab"><div><p class="kicker"><b>SEGUINDO</b></p><h2>Relacionados</h2></div></div>' +
        '<div class="grade">' + related.map(window.cartaoMetodo).join("") + "</div></section>"
      : "") +
    "</article>";

  function ficha(k, v) {
    return '<div class="ficha"><span class="k">' + k + "</span><span class=\"v\">" + window.esc(v) + "</span></div>";
  }

  function listaHtml(arr) {
    if (!arr || !arr.length) return '<ul><li class="vazia">Nenhum relatado com frequência</li></ul>';
    return "<ul>" + arr.map(function (x) { return "<li>" + window.esc(x) + "</li>"; }).join("") + "</ul>";
  }

  function letreiroDoMetodo(x) {
    var itens = [
      "EFICÁCIA: <b>" + window.txtEficacia(x).toUpperCase() + "</b>",
      x.protegeIST ? "PROTEGE DE <b>IST</b>" : "NÃO PROTEGE DE <b>IST</b>",
      x.disponivelSUS ? "GRATUITO NO <b>SUS</b>" : "FORA DO <b>SUS</b>",
      "DURAÇÃO: <b>" + window.esc(x.duracaoTexto.toUpperCase()) + "</b>",
      x.hormonal ? "<b>HORMONAL</b>" : "SEM <b>HORMÔNIO</b>",
    ];
    return itens.map(function (t) { return "<span>" + t + "</span>"; }).join("");
  }

  window.montarTopo("inicio");
  window.montarRodape();
  window.instalarTrilhaLeitura();
  window.revelar(document);
})();
