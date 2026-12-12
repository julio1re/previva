/* ============================================================
   Previva — núcleo do registro de métodos
   ------------------------------------------------------------
   O registro é montado por partes: cada arquivo metodos-*.js
   faz push() em window.PREVIVA_METODOS. Os demais módulos
   (medicamentos.js, estudos.js) referenciam métodos por slug.

   Regras do schema (comentado de propósito — este projeto é
   para ser lido e editado por pessoas):
   - slug: id único, minúsculas, sem acento. Mudar um slug quebra
     as ligações de estudos.js e medicamentos.js.
   - cor: cor sólida de destaque (sem gradiente — decisão de
     design: menos "cara de IA", mais editorial).
   - imagem: caminho RELATIVO, para funcionar em file:// .
   - eficaciaPerfeita/eficaciaUsoComum: número 0–100 ou null.
     null = não há número: contracepção de emergência ("uso
     eventual") ou método com emEstudo: true. Nunca use 0 para
     "não sei" — apareceria como 0% de eficácia.
   - usoContinuo: true se a proteção vale o tempo todo (pílula,
     DIU, injeção…); false se só vale em cada relação.
   - relacionados: só slugs que existem.
   Total atual: 24 métodos (21 femininos + 3 masculinos).
   ============================================================ */
(function () {
  "use strict";

  window.PREVIVA_METODOS = window.PREVIVA_METODOS || [];
  window.__porSlug = null;

  window.getMetodo = function (slug) {
    if (!window.__porSlug) {
      window.__porSlug = {};
      window.PREVIVA_METODOS.forEach(function (m) {
        window.__porSlug[m.slug] = m;
      });
    }
    return window.__porSlug[slug] || null;
  };

  // Desempate quando dois métodos têm a mesma eficácia (e ordem de
  // quem não tem número, que vai sempre para o fim).
  window.PREVIVA_ORDEM = [
    "implante", "diu-hormonal", "diu-cobre",
    "injecao", "pilula-combinada", "minipilula", "anel-vaginal", "adesivo",
    "emergencia",
    "camisinha-masculina", "camisinha-feminina", "diafragma", "capuz-cervical",
    "espermicidas", "esponja",
    "sintotermico", "billings", "dias-fixos", "twoday", "marquette", "mela",
    "gel-nest",
    "laqueadura", "vasectomia",
  ];

  window.metodosOrdenados = function () {
    var ordem = window.PREVIVA_ORDEM;
    // do mais ao menos eficaz, pelo uso comum
    return window.PREVIVA_METODOS.slice().sort(function (a, b) {
      var ea = a.eficaciaUsoComum == null ? -1 : a.eficaciaUsoComum;
      var eb = b.eficaciaUsoComum == null ? -1 : b.eficaciaUsoComum;
      return eb - ea || ordem.indexOf(a.slug) - ordem.indexOf(b.slug);
    });
  };

  window.FILTROS_METODOS = [
    { id: "todos",          label: "Todos",              test: function () { return true; } },
    { id: "larc",           label: "Longa duração",      test: function (m) { return ["implante","diu-hormonal","diu-cobre"].indexOf(m.slug) >= 0; } },
    { id: "hormonal",       label: "Hormonal",           test: function (m) { return m.hormonal; } },
    { id: "nao-hormonal",   label: "Não hormonal",       test: function (m) { return !m.hormonal; } },
    { id: "protege-ist",    label: "Protege de IST",     test: function (m) { return m.protegeIST; } },
    { id: "uso-continuo",   label: "Uso contínuo",       test: function (m) { return m.usoContinuo; } },
    { id: "sem-receita",    label: "Sem receita",        test: function (m) { return !m.requisitaReceita; } },
    { id: "sus",            label: "Grátis no SUS",      test: function (m) { return m.disponivelSUS; } },
  ];
})();
