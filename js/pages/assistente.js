/* Previva — assistente de escolha: 5 perguntas, pontuação por afinidade */
(function () {
  "use strict";

  var etapa = 0;
  var escolhas = [];   // índice da opção marcada em cada pergunta
  var respostas = {};  // soma dos pontos, recalculada só no resultado

  /* cada resposta soma pontos aos traços; no fim, traços combinam com métodos */
  var perguntas = [
    {
      pergunta: "Lembrar de tomar algo todo dia é realista pra você?",
      opcoes: [
        { t: "Prefiro não depender da minha memória", pontos: { larc: 3, continuo: 2 } },
        { t: "Consigo manter rotina diária, sem problema", pontos: { diario: 3 } },
        { t: "Só quero lembrar quando vou ter relação", pontos: { naHora: 3 } },
      ],
    },
    {
      pergunta: "Como você se sente com hormônios?",
      opcoes: [
        { t: "Quero evitar — meu corpo, meu ciclo", pontos: { semHormonio: 4 } },
        { t: "Tudo bem usar hormônios", pontos: { hormonal: 2 } },
        { t: "Evitar estrogênio, mas progestagênio ok", pontos: { soProgestogenio: 3 } },
      ],
    },
    {
      pergunta: "Proteger também contra ISTs é prioridade?",
      opcoes: [
        { t: "Sim — camisinha sempre, em qualquer cenário", pontos: { ist: 4 } },
        { t: "Uso camisinha junto com outro método", pontos: { ist: 2 } },
        { t: "Parceiro(a) fixo(a), já testado(a) — foco é só gravidez", pontos: { larc: 1 } },
      ],
    },
    {
      pergunta: "E o orçamento?",
      opcoes: [
        { t: "Precisa ser gratuito no SUS", pontos: { sus: 4 } },
        { t: "Posso pagar pouco por mês", pontos: { barato: 2 } },
        { t: "Custo inicial alto é ok se durar anos", pontos: { larc: 2, investimento: 2 } },
      ],
    },
    {
      pergunta: "Futuro: filhos em vista?",
      opcoes: [
        { t: "Quero engravidar em breve ou já estou tentando", pontos: { fertilidade: 3 } },
        { t: "Não quero (mais) filhos — decisão definitiva", pontos: { permanente: 14 } },
        { t: "Nada decidido — reversibilidade importa", pontos: { larc: 2, reversivel: 2 } },
      ],
    },
  ];

  var elEtapa = document.getElementById("etapa");

  function iniciar() {
    etapa = 0; escolhas = [];
    renderizar();
  }

  // quem usa teclado ou leitor de tela continua na pergunta nova,
  // em vez de voltar para o começo da página
  function focarPergunta() {
    var p = elEtapa.querySelector(".pergunta-grande");
    if (p) p.focus();
  }

  function renderizar() {
    if (etapa < perguntas.length) {
      var p = perguntas[etapa];
      elEtapa.innerHTML =
        '<p class="kicker">PERGUNTA <b>' + (etapa + 1) + "/" + perguntas.length + "</b></p>" +
        '<p class="pergunta-grande digita" tabindex="-1">' + window.esc(p.pergunta) + "</p>" +
        '<div class="opcoes">' +
        p.opcoes.map(function (o, i) {
          return '<button type="button" data-i="' + i + '"><span>' + window.esc(o.t) + "</span><span class=\"mono\">" + (i + 1) + "</span></button>";
        }).join("") +
        "</div>" +
        (etapa > 0 ? '<p style="margin-top:1rem"><button class="btn sec" id="voltar" type="button">← voltar</button></p>' : "");
      window.revelar(elEtapa);
      return;
    }
    resultado();
  }

  elEtapa.addEventListener("click", function (ev) {
    var opt = ev.target.closest(".opcoes button");
    if (opt) {
      escolhas[etapa] = parseInt(opt.getAttribute("data-i"), 10);
      etapa++;
      renderizar();
      focarPergunta();
      return;
    }
    if (ev.target.id === "voltar") {
      etapa = Math.max(0, etapa - 1);
      renderizar();
      focarPergunta();
    }
  });

  var LARC = ["implante", "diu-hormonal", "diu-cobre"];
  var PERMANENTES = ["laqueadura", "vasectomia"];
  var ROTINA_DIARIA = ["pilula-combinada", "minipilula", "sintotermico", "billings", "twoday", "marquette", "dias-fixos"];
  var NA_RELACAO = ["camisinha-masculina", "camisinha-feminina", "diafragma", "capuz-cervical", "esponja"];
  var COM_ESTROGENIO = ["pilula-combinada", "anel-vaginal", "adesivo"]; // injeção: existe a trimestral, sem estrogênio
  var SEM_CUSTO = ["billings", "twoday"]; // só observação, nada para comprar

  // Fora do assistente: não são método regular para escolher como primeiro
  // (emergência, espermicida sozinho), valem só no pós-parto (amamentação)
  // ou ainda não existem para uso (em estudo).
  var FORA = ["emergencia", "espermicidas", "mela"];

  function em(lista, m) { return lista.indexOf(m.slug) >= 0; }
  function semCusto(m) { return m.disponivelSUS || em(SEM_CUSTO, m); }

  /* o que a pessoa disse com todas as letras elimina, não só desconta pontos */
  function cabe(m) {
    if (m.emEstudo || em(FORA, m)) return false;
    if (respostas.semHormonio && m.hormonal) return false;
    if (respostas.soProgestogenio && em(COM_ESTROGENIO, m)) return false;
    if (respostas.sus && !semCusto(m)) return false;
    if (!respostas.permanente && em(PERMANENTES, m)) return false;
    return true;
  }

  /* traço → pontos do método */
  function afinidade(m) {
    var s = 0;
    if (respostas.larc && em(LARC, m)) s += respostas.larc;
    if (respostas.continuo && m.usoContinuo && !em(ROTINA_DIARIA, m)) s += respostas.continuo;
    if (respostas.diario && em(ROTINA_DIARIA, m)) s += respostas.diario;
    if (respostas.naHora && em(NA_RELACAO, m)) s += respostas.naHora;
    if (respostas.semHormonio && !m.hormonal) s += respostas.semHormonio;
    if (respostas.hormonal && m.hormonal) s += respostas.hormonal;
    if (respostas.soProgestogenio && m.hormonal) s += respostas.soProgestogenio;
    if (respostas.ist && m.protegeIST) s += respostas.ist;
    if (respostas.sus && m.disponivelSUS) s += respostas.sus;
    if (respostas.barato && semCusto(m)) s += respostas.barato;
    if (respostas.investimento && m.duracaoMeses >= 36) s += respostas.investimento;
    if (respostas.fertilidade) {
      // dá para parar quando quiser, sem procedimento; a trimestral pode atrasar a volta
      if (em(NA_RELACAO, m) || em(ROTINA_DIARIA, m)) s += respostas.fertilidade;
      if (m.slug === "injecao") s -= respostas.fertilidade;
    }
    if (respostas.permanente && em(PERMANENTES, m)) s += respostas.permanente;
    if (respostas.reversivel && em(LARC, m)) s += 1;
    return s;
  }

  function resultado() {
    // soma a partir das escolhas: voltar e mudar a resposta não deixa ponto velho
    respostas = {};
    escolhas.forEach(function (i, q) {
      var pontos = perguntas[q].opcoes[i].pontos;
      Object.keys(pontos).forEach(function (k) {
        respostas[k] = (respostas[k] || 0) + pontos[k];
      });
    });

    // empate: vem antes o mais eficaz no uso comum
    var lista = window.PREVIVA_METODOS
      .filter(cabe)
      .map(function (m) { return { m: m, s: afinidade(m) }; })
      .sort(function (a, b) { return b.s - a.s || b.m.eficaciaUsoComum - a.m.eficaciaUsoComum; })
      .slice(0, 3);

    elEtapa.innerHTML =
      '<p class="kicker">RESULTADO · PERFIL INDIVIDUAL</p>' +
      '<p class="pergunta-grande" tabindex="-1">Pelas suas respostas, comece olhando <em>estes três</em>.</p>' +
      '<p class="lede" style="margin-bottom:1.2rem">A ordem reflete afinidade com o que você marcou — não um diagnóstico. Leve o resultado para a consulta e converse com um profissional.</p>' +
      '<div class="grade">' + lista.map(function (x) { return window.cartaoMetodo(x.m); }).join("") + "</div>" +
      '<div class="resultado-card rv">' +
      '<p class="kicker" style="margin-bottom:.5rem"><b>LEMBRETES</b></p>' +
      "<ul style=\"list-style:none\">" +
      '<li style="padding:.3rem 0;border-bottom:1px dashed var(--linha)">Camisinha continua valendo junto de qualquer método — só ela protege de ISTs.</li>' +
      '<li style="padding:.3rem 0;border-bottom:1px dashed var(--linha)">A avaliação clínica (pressão, histórico, ciclo) pode mudar a indicação.</li>' +
      '<li style="padding:.3rem 0">Se você não se adaptar, trocar de método é normal — volte à UBS e converse.</li>' +
      "</ul></div>" +
      '<p style="margin-top:1.2rem"><button class="btn sec" id="refazer" type="button">refazer o assistente</button></p>';

    window.revelar(elEtapa);
    document.getElementById("refazer").addEventListener("click", function () { iniciar(); focarPergunta(); });
  }

  window.montarTopo("assistente");
  window.montarRodape();
  window.instalarTrilhaLeitura();
  iniciar();
})();
