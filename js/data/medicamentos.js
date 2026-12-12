/* ============================================================
   Previva — registro de medicamentos contraceptivos (20 itens)
   ------------------------------------------------------------
   Nome, fabricante e princípio ativo conferidos nos dados abertos
   da Anvisa em 11/12/2026 (todos com registro ativo; o DIU de
   cobre é registrado como dispositivo, em outra base). As doses e
   o esquema da cartela NÃO constam dessa base: confira na bula ao
   atualizar.

   - metodoSlug: liga o produto à ficha do método
   - sus: true = o SUS fornece essa COMPOSIÇÃO (não a marca)
   - destaque: só nas multifásicas; o texto antes do travessão
     vira selo na página de remédios
   - composicao: aceita apenas <b>; o resto é escapado
   ============================================================ */
(function () {
  "use strict";

  window.PREVIVA_REMEDIOS = [
    {
      nome: "Microvlar",
      fabricante: "União Química",
      composicao: "<b>Etinilestradiol 0,03 mg + levonorgestrel 0,15 mg</b> — 21 comprimidos, com pausa de 7 dias.",
      tipo: "combinada monofásica",
      metodoSlug: "pilula-combinada",
      receita: true, sus: true,
      destaque: null,
      detalhe: "É a composição da pílula combinada que o SUS fornece. Outras marcas com a mesma fórmula: Ciclo 21, Level e Nociclin.",
    },
    {
      nome: "Mercilon",
      fabricante: "Organon",
      composicao: "<b>Etinilestradiol 0,02 mg + desogestrel 0,15 mg</b> — 21 comprimidos.",
      tipo: "combinada monofásica",
      metodoSlug: "pilula-combinada",
      receita: true, sus: false,
      destaque: null,
      detalhe: "O desogestrel está ligado a um risco de trombose um pouco maior que o do levonorgestrel.",
    },
    {
      nome: "Femiane",
      fabricante: "União Química",
      composicao: "<b>Etinilestradiol 0,02 mg + gestodeno 0,075 mg</b> — 21 comprimidos.",
      tipo: "combinada monofásica",
      metodoSlug: "pilula-combinada",
      receita: true, sus: false,
      destaque: null,
      detalhe: "Vale para o gestodeno a mesma observação do desogestrel sobre trombose: converse sobre o seu histórico.",
    },
    {
      nome: "Yasmin",
      fabricante: "Bayer",
      composicao: "<b>Etinilestradiol 0,03 mg + drospirenona 3 mg</b> — 21 comprimidos.",
      tipo: "combinada monofásica",
      metodoSlug: "pilula-combinada",
      receita: true, sus: false,
      destaque: null,
      detalhe: "A drospirenona reduz a retenção de líquido. Não é indicada para quem tem doença nos rins ou nas glândulas adrenais.",
    },
    {
      nome: "Mercilon Conti",
      fabricante: "Organon",
      composicao: "<b>Etinilestradiol + desogestrel em 2 fases</b> — 21 comprimidos com os dois hormônios, 2 sem hormônio e 5 só com estrogênio em dose baixa.",
      tipo: "combinada bifásica",
      metodoSlug: "pilula-combinada",
      receita: true, sus: false,
      destaque: "2 fases — a dose muda no fim da cartela, no lugar da pausa tradicional.",
      detalhe: "São 28 comprimidos, sem dias de pausa. Siga a ordem da cartela.",
    },
    {
      nome: "Triquilar",
      fabricante: "União Química",
      composicao: "<b>Etinilestradiol + levonorgestrel em 3 fases</b> — 6, 5 e 10 comprimidos com doses diferentes (21 no total).",
      tipo: "combinada trifásica",
      metodoSlug: "pilula-combinada",
      receita: true, sus: false,
      destaque: "3 fases — são os mesmos 2 hormônios das outras combinadas, em três doses ao longo da cartela.",
      detalhe: "Exige seguir a ordem das cores na cartela.",
    },
    {
      nome: "Qlaira",
      fabricante: "Bayer",
      composicao: "<b>Valerato de estradiol + dienogeste em 4 fases</b> — 26 comprimidos ativos e 2 sem hormônio.",
      tipo: "combinada quadrifásica",
      metodoSlug: "pilula-combinada",
      receita: true, sus: false,
      destaque: "4 fases — 2 hormônios em quatro etapas de dose ao longo da cartela.",
      detalhe: "Usa estradiol no lugar do etinilestradiol. Tem regra própria para esquecimentos: confira a bula.",
    },
    {
      nome: "Stezza",
      fabricante: "Theramex",
      composicao: "<b>Acetato de nomegestrol 2,5 mg + estradiol 1,5 mg</b> — 24 comprimidos ativos e 4 sem hormônio.",
      tipo: "combinada monofásica",
      metodoSlug: "pilula-combinada",
      receita: true, sus: false,
      destaque: null,
      detalhe: "Usa estradiol no lugar do etinilestradiol, com pausa curta de 4 dias. Iziz (Libbs) tem a mesma composição.",
    },
    {
      nome: "Nextela",
      fabricante: "Libbs",
      composicao: "<b>Estetrol 14,2 mg + drospirenona 3 mg</b> — 24 comprimidos ativos e 4 sem hormônio.",
      tipo: "combinada monofásica",
      metodoSlug: "pilula-combinada",
      receita: true, sus: false,
      destaque: null,
      detalhe: "Usa estetrol, um estrogênio mais novo. Ainda faltam estudos grandes sobre risco de trombose.",
    },
    {
      nome: "Norestin",
      fabricante: "Biolab",
      composicao: "<b>Noretisterona 0,35 mg</b> — 35 comprimidos, sem pausa e sem estrogênio.",
      tipo: "só progestagênio",
      metodoSlug: "minipilula",
      receita: true, sus: true,
      destaque: null,
      detalhe: "É a composição da minipílula que o SUS fornece. A margem de atraso é de só 3 horas.",
    },
    {
      nome: "Cerazette",
      fabricante: "Organon",
      composicao: "<b>Desogestrel 0,075 mg (75 mcg)</b> — 28 comprimidos, sem pausa e sem estrogênio.",
      tipo: "só progestagênio",
      metodoSlug: "minipilula",
      receita: true, sus: false,
      destaque: null,
      detalhe: "A margem de atraso é de 12 horas, maior que a da noretisterona.",
    },
    {
      nome: "Slinda",
      fabricante: "Exeltis",
      composicao: "<b>Drospirenona 4 mg</b> — 24 comprimidos ativos e 4 sem hormônio, sem estrogênio.",
      tipo: "só progestagênio",
      metodoSlug: "minipilula",
      receita: true, sus: false,
      destaque: null,
      detalhe: "A margem de atraso é de 24 horas. Não é indicada para quem tem doença nos rins ou nas glândulas adrenais.",
    },
    {
      nome: "NuvaRing",
      fabricante: "Organon",
      composicao: "<b>Etonogestrel 11,7 mg + etinilestradiol 2,7 mg</b> — anel flexível que libera os hormônios por 3 semanas.",
      tipo: "anel vaginal",
      metodoSlug: "anel-vaginal",
      receita: true, sus: false,
      destaque: null,
      detalhe: "Fica 3 semanas no lugar, com 1 semana de pausa antes do anel seguinte.",
    },
    {
      nome: "Evra",
      fabricante: "Gedeon Richter",
      composicao: "<b>Norelgestromina + etinilestradiol</b> — adesivo que libera os hormônios pela pele durante 7 dias.",
      tipo: "adesivo transdérmico",
      metodoSlug: "adesivo",
      receita: true, sus: false,
      destaque: null,
      detalhe: "Troca semanal por 3 semanas, com 1 semana de pausa.",
    },
    {
      nome: "Mesigyna",
      fabricante: "Bayer",
      composicao: "<b>Enantato de noretisterona 50 mg + valerato de estradiol 5 mg</b> — injeção intramuscular mensal.",
      tipo: "injetável mensal",
      metodoSlug: "injecao",
      receita: true, sus: true,
      destaque: null,
      detalhe: "O SUS fornece essa composição. Aplicação a cada 30 dias, com margem de 3 dias para mais ou para menos.",
    },
    {
      nome: "Depo-Provera",
      fabricante: "Pfizer",
      composicao: "<b>Acetato de medroxiprogesterona 150 mg</b> — injeção intramuscular a cada 12 semanas.",
      tipo: "injetável trimestral",
      metodoSlug: "injecao",
      receita: true, sus: true,
      destaque: null,
      detalhe: "Só progestagênio. O SUS fornece essa composição. Converse sobre densidade óssea no uso prolongado.",
    },
    {
      nome: "Implanon NXT",
      fabricante: "Organon",
      composicao: "<b>Etonogestrel 68 mg</b> — bastão de 4 cm colocado sob a pele do braço, por até 3 anos.",
      tipo: "implante subdérmico",
      metodoSlug: "implante",
      receita: true, sus: true,
      destaque: null,
      detalhe: "É o implante distribuído pelo SUS desde 2025. Colocação e retirada com anestesia local. Fora do Brasil, chama-se Nexplanon.",
    },
    {
      nome: "DIU de cobre T 380A",
      fabricante: "Vários fabricantes",
      composicao: "<b>380 mm² de cobre</b> em um corpo de plástico em forma de T — até 10 anos, sem hormônio.",
      tipo: "DIU de cobre",
      metodoSlug: "diu-cobre",
      receita: false, sus: true,
      destaque: null,
      detalhe: "É um dispositivo, não um medicamento. Inserção por médico ou enfermeiro capacitado.",
    },
    {
      nome: "Mirena",
      fabricante: "Bayer",
      composicao: "<b>Levonorgestrel 52 mg</b> — dispositivo que libera o hormônio dentro do útero.",
      tipo: "DIU hormonal",
      metodoSlug: "diu-hormonal",
      receita: true, sus: true,
      destaque: null,
      detalhe: "O SUS fornece DIU com essa composição. Também é indicado para fluxo menstrual muito abundante.",
    },
    {
      nome: "Diad",
      fabricante: "Cimed",
      composicao: "<b>Levonorgestrel 0,75 mg</b> — 2 comprimidos, que somam a dose de 1,5 mg.",
      tipo: "emergência",
      metodoSlug: "emergencia",
      receita: false, sus: true,
      destaque: null,
      detalhe: "O SUS fornece essa composição. Em dose única de 1,5 mg há Pozato Uni e Postinor Uno, entre outras marcas.",
    },
  ];

  window.getRemediosPorMetodo = function (slug) {
    return window.PREVIVA_REMEDIOS.filter(function (r) { return r.metodoSlug === slug; });
  };
})();
