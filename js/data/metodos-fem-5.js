/* Previva — métodos femininos, parte 5: dias fixos, TwoDay e Marquette */
(function () {
  "use strict";

  window.PREVIVA_METODOS.push(
    {
      slug: "dias-fixos",
      nome: "Dias Fixos (colar de contas)",
      categoria: "feminino",
      imagem: "images/metodos/dias-fixos.png",
      cor: "#91412F",
      resumo:
        "Método de calendário simplificado com um colar de contas coloridas — para ciclos de 26 a 32 dias.",
      eficaciaPerfeita: 95,
      eficaciaUsoComum: 88,
      duracaoTexto: "Contagem a cada ciclo",
      duracaoMeses: null,
      hormonal: false,
      protegeIST: false,
      usoContinuo: true,
      requisitaReceita: false,
      disponivelSUS: false,
      custoTexto: "R$ 20–60 pelo colar (ou um app confiável); quase sem custo",
      inicioEfeito: "Protege a partir do primeiro ciclo em que o colar for usado corretamente.",
      comoFunciona:
        "Estudos do Instituto Georgetown (IRH) mostraram que em ciclos de 26–32 dias a janela fértil cai quase sempre entre os dias 8 e 19. O colar tem 32 contas: uma vermelha (dia 1 da menstruação), as marrons (dias de baixa chance) e as brancas (dias 8 a 19, os férteis).",
      comoUsa:
        "No primeiro dia da menstruação, desloca o anel para a conta vermelha. A cada dia, move uma conta. Contas brancas (dias 8 a 19): dias férteis — abstinência ou barreira. Contas marrons: dias de baixa fertilidade. Se dois ciclos seguidos saírem da faixa 26–32, o método deixa de ser indicado.",
      efeitosColaterais: [],
      vantagens: [
        "Simples de verdade: um colar e pronto",
        "Ótima porta de entrada para consciência fértil",
        "Validado em estudos multinacionais (incluindo América Latina)",
      ],
      desvantagens: [
        "Só serve para ciclos de 26–32 dias — a maioria das pessoas, mas não todas",
        "Não percebe ovulações fora do padrão do ciclo",
        "Não protege contra ISTs",
      ],
      atencoes: [
        "Ciclo menor que 26 ou maior que 32 dias? Escolha outro MEF (sintotérmico, Billings)",
        "Não protege contra infecções sexualmente transmissíveis",
      ],
      fontes: [
        { nome: "Arévalo et al. (2002), PMID 12057784", detalhe: "478 mulheres: falha de 4,75% com uso correto e 11,96% com uso comum em 13 ciclos." },
        { nome: "Georgetown IRH — Standard Days Method", detalhe: "Grupo que criou o método e o colar CycleBeads, testado na Bolívia, no Peru e nas Filipinas." },
      ],
      faq: [
        { pergunta: "O colar é obrigatório?", resposta: "O colar ajuda muito a não se perder na contagem, mas o mesmo esquema funciona em papel, calendário ou app. O essencial é marcar o dia 1 e contar direitinho." },
        { pergunta: "Meu ciclo é de 35 dias. Posso usar?", resposta: "Não — fora da faixa 26–32 a janela fixa deixa de ser confiável. Prefira um método que observe sinais do corpo (muco, temperatura) em vez de contar dias." },
      ],
      relacionados: ["twoday", "sintotermico", "billings"],
    },
    {
      slug: "twoday",
      nome: "MEF TwoDay",
      categoria: "feminino",
      imagem: "images/metodos/twoday.png",
      cor: "#6B4A2F",
      resumo:
        "Duas perguntas simples sobre o muco, feitas todo dia — a versão mais rápida de consciência fértil.",
      eficaciaPerfeita: 96,
      eficaciaUsoComum: 86,
      duracaoTexto: "Checagem diária de 1 minuto",
      duracaoMeses: null,
      hormonal: false,
      protegeIST: false,
      usoContinuo: true,
      requisitaReceita: false,
      disponivelSUS: false,
      custoTexto: "Gratuito (checagem própria); opcional: caderno de registros",
      inicioEfeito: "Protege desde que as duas perguntas diárias sejam respondidas com honestidade.",
      comoFunciona:
        "O TwoDay pergunta: (1) Hoje eu percebi secreção (muco)? (2) Ontem eu percebi secreção? Se QUALQUER resposta for sim, é dia fértil. Sem secreção hoje nem ontem = dia de baixa fertilidade. A lógica é conservadora por design: melhor sobrar dia de cautela do que errar a janela.",
      comoUsa:
        "Todo dia (manhã e noite ajudam), perceba a presença de muco na sensação da vulva ou no papel higiênico — não importa a textura, só a presença. Registre sim/não em um app ou caderno. Dia fértil: abstinência ou barreira. Dois 'nãos' seguidos: proteção natural do método.",
      efeitosColaterais: [],
      vantagens: [
        "Regra única e simplíssima — sem tabelas nem contagens",
        "Não exige termômetro nem horário fixo",
        "Funciona em ciclos regulares e irregulares",
      ],
      desvantagens: [
        "Interpretação presença/ausência exige atenção diária honesta",
        "Mais dias férteis marcados que métodos mais refinados (mais abstinência)",
        "Não protege contra ISTs",
      ],
      atencoes: [
        "Corrimentos por infecção confundem o método — trate antes de usar TwoDay",
        "Não protege contra infecções sexualmente transmissíveis",
      ],
      fontes: [
        { nome: "Arévalo et al. (2004), PMID 15482764", detalhe: "450 mulheres: falha de 3,5% com uso correto e 13,7% com uso comum no primeiro ano." },
        { nome: "Georgetown IRH — TwoDay Method", detalhe: "Grupo que criou a regra das duas perguntas, testada na Guatemala, no Peru e nas Filipinas." },
      ],
      faq: [
        { pergunta: "Qual a diferença para o Billings?", resposta: "O Billings classifica texturas (cremoso, elástico, seco) e tem regras de pico; o TwoDay só pergunta se há ou não muco. É mais fácil de aprender, porém marca mais dias como férteis." },
        { pergunta: "Preciso de app?", resposta: "Não — um caderno com S/N por dia resolve. Apps só facilitam guardar o histórico." },
      ],
      relacionados: ["billings", "dias-fixos", "sintotermico"],
    },
    {
      slug: "marquette",
      nome: "MEF Marquette (monitor eletrônico)",
      categoria: "feminino",
      imagem: "images/metodos/marquette.png",
      cor: "#4A6B5C",
      resumo:
        "Consciência fértil com monitor eletrônico de urina que detecta o pico de LH — menos interpretação, mais dados.",
      eficaciaPerfeita: 98,
      eficaciaUsoComum: 93,
      duracaoTexto: "Teste diário na fase fértil estimada",
      duracaoMeses: null,
      hormonal: false,
      protegeIST: false,
      usoContinuo: true,
      requisitaReceita: false,
      disponivelSUS: false,
      custoTexto: "R$ 600–1.200 o monitor + ~R$ 50–100/mês em tiras de teste",
      inicioEfeito: "Protege a partir do primeiro ciclo completo com o monitor + regras do método.",
      comoFunciona:
        "O monitor ClearBlue Fertility Monitor lê tiras de urina e mede LH (hormônio luteinizante) e estrogênios, que disparam 24–36 horas antes da ovulação. O método Marquette, criado pela Marquette University (EUA), combina a leitura do aparelho com regras de muco e temperatura de apoio — dupla checagem.",
      comoUsa:
        "A partir do dia ~5 do ciclo, testa-se a urina da manhã com a tira no monitor; ele marca FERTIL ou NÃO-FERTIL. Nos dias de teste, mais leitura de muco com as regras do método. Dias marcados como férteis: abstinência ou barreira. O monitor vai aprendendo o seu padrão ciclo a ciclo.",
      efeitosColaterais: [],
      vantagens: [
        "Subjetividade mínima: o aparelho mede hormônio de verdade",
        "Eficácia em uso comum acima dos outros MEFs",
        "Funciona bem em ciclos irregulares (o monitor se adapta)",
      ],
      desvantagens: [
        "Custo inicial alto (monitor) e tiras recorrentes",
        "Tiras podem faltar no Brasil (importação)",
        "Monitor marca dias extras de cautela nos primeiros ciclos",
        "Não protege contra ISTs",
      ],
      atencoes: [
        "Use as regras oficiais do protocolo Marquette (universidade publica atualizações) — o monitor sozinho não é o método",
        "Não protege contra infecções sexualmente transmissíveis",
      ],
      fontes: [
        { nome: "Marquette University — College of Nursing", detalhe: "Grupo desenvolveu e acompanha o protocolo Marquette desde os anos 1990, com estudos de eficácia publicados." },
        { nome: "Mu, Fehring e Bouchard (2022), PMID 35321484", detalhe: "1.221 mulheres: falha de 6,7% em uso comum no primeiro ano (8,0% no pós-parto e amamentação)." },
      ],
      faq: [
        { pergunta: "Vale o custo comparado a outros MEFs?", resposta: "Se você prefere dados objetivos a interpretação manual e tem orçamento para as tiras, sim. Se o custo incomoda, o sintotérmico com termômetro basal custa menos, mas exige mais treino e interpretação." },
        { pergunta: "Serve para engravidar também?", resposta: "Sim — o monitor marca os dias de pico de fertilidade com precisão, o que torna o Marquette popular entre casais tentando engravidar." },
      ],
      relacionados: ["sintotermico", "twoday", "dias-fixos"],
    }
  );
})();
