/* Previva — métodos femininos, parte 4: permanente, emergência, lactação e
   primeiros métodos de consciência fértil */
(function () {
  "use strict";

  window.PREVIVA_METODOS.push(
    {
      slug: "laqueadura",
      nome: "Laqueadura (esterilização)",
      categoria: "feminino",
      imagem: "images/metodos/laqueadura.png",
      cor: "#7E2D3C",
      resumo:
        "Cirurgia definitiva que corta ou bloqueia as trompas — decisão permanente para quem não quer mais filhos.",
      eficaciaPerfeita: 99.6,
      eficaciaUsoComum: 99.5,
      duracaoTexto: "Permanente",
      duracaoMeses: null,
      hormonal: false,
      protegeIST: false,
      usoContinuo: true,
      requisitaReceita: true,
      disponivelSUS: true,
      custoTexto: "Gratuita pelo SUS (oferece o procedimento cirúrgico)",
      inicioEfeito: "Protege logo após a cirurgia.",
      comoFunciona:
        "Cirurgia que corta, amarra ou coloca clipes nas trompas uterinas, impedindo que o espermatozoide encontre o óvulo. Os ovários continuam produzindo hormônios normalmente — a menstruação continua.",
      comoUsa:
        "Requer avaliação médica e planejamento: a lei brasileira (Lei 14.443/2022, em vigor desde 2023) permite a quem tem 21 anos ou mais, ou pelo menos 2 filhos vivos, com prazo mínimo de 60 dias entre o pedido e a cirurgia. Pode ser feita durante o parto, se pedida com 60 dias de antecedência. Não precisa de autorização do cônjuge.",
      efeitosColaterais: [
        "Riscos cirúrgicos comuns (infecção, dor — raros)",
        "Possível dor abdominal temporária pós-cirurgia",
      ],
      vantagens: [
        "Eficácia definitiva e imediata",
        "Sem hormônios e sem manutenção",
        "Realizada gratuitamente pelo SUS",
        "Pode ser feita no parto, se pedida 60 dias antes",
      ],
      desvantagens: [
        "Reversão cirúrgica é difícil, cara e não garantida",
        "Não protege contra ISTs",
        "Decisão irreversível — exige certeza e reflexão",
      ],
      atencoes: [
        "A esterilização não afeta libido ou hormônios — a produção hormonal dos ovários continua normal",
        "Pensou em mudar de ideia? Converse também sobre reversão e técnicas de reprodução assistida antes da cirurgia",
        "Não protege contra infecções sexualmente transmissíveis",
      ],
      fontes: [
        { nome: "Lei 14.443/2022 (vigente desde mar/2023)", detalhe: "Reduziu a idade mínima para esterilização voluntária de 25 para 21 anos e permitiu a laqueadura durante o parto, se pedida 60 dias antes." },
        { nome: "Ministério da Saúde", detalhe: "A esterilização cirúrgica feminina é ofertada gratuitamente pelo SUS, com direito à reflexão de 60 dias." },
        { nome: "CDC — Effectiveness of Family Planning Methods", detalhe: "Esterilização feminina: 99,5% de eficácia." },
      ],
      faq: [
        { pergunta: "A laqueadura antecipa a menopausa?", resposta: "Não. Os ovários continuam funcionando e produzindo hormônios normalmente. Só é interrompido o caminho entre o óvulo e o útero." },
        { pergunta: "Posso fazer na cesárea?", resposta: "Sim — a Lei 14.443/2022 permite fazer a laqueadura durante o parto, desde que o pedido tenha sido registrado pelo menos 60 dias antes. Fale disso no pré-natal." },
      ],
      relacionados: ["vasectomia", "diu-hormonal", "implante"],
    },
    {
      slug: "emergencia",
      nome: "Contracepção de Emergência",
      categoria: "feminino",
      imagem: "images/metodos/emergencia.png",
      cor: "#91412F",
      resumo:
        "Plano B, não plano A: pílula do dia seguinte ou DIU de cobre após uma relação sem proteção — uso eventual, nunca rotina.",
      eficaciaPerfeita: null,
      eficaciaUsoComum: null,
      duracaoTexto: "Uso eventual",
      duracaoMeses: null,
      hormonal: true,
      protegeIST: false,
      usoContinuo: false,
      requisitaReceita: false,
      disponivelSUS: true,
      custoTexto: "Gratuita nas UBS e prontos-socorros; na farmácia R$ 8–45",
      inicioEfeito:
        "Levonorgestrel 1,5 mg: até 5 dias após a relação, quanto antes melhor (a eficácia cai com o tempo). DIU de cobre: até 5 dias, com falha de cerca de 0,1%.",
      comoFunciona:
        "O levonorgestrel em dose única adia a ovulação — se o óvulo já saiu, o método não age. O DIU de cobre não mexe na ovulação: o cobre prejudica espermatozoides e óvulos e impede a fecundação, por isso é a opção mais eficaz (mais de 99%). Nenhuma das duas interrompe uma gravidez já instalada.",
      comoUsa:
        "Tome a pílula o quanto antes (ideal: até 72h; ainda ajuda até 120h). Pode repetir se vomitar em até 3 horas. Depois, retome ou inicie um método regular — e faça teste de gravidez se a menstruação não vier em até 3 semanas depois da pílula. Sempre que possível, prefira buscar a UBS: a equipe também testa ISTs e orienta método contínuo.",
      efeitosColaterais: [
        "Náusea e enjoo (em até 20% dos casos)",
        "Menstruação adiantada ou atrasada",
        "Dor de cabeça e sensibilidade nos seios",
        "Fadiga passageira",
      ],
      vantagens: [
        "Última linha de defesa depois de falha ou violência sexual",
        "Sem receita em farmácias e gratuita no SUS",
        "Não tem limite de uso na vida",
        "DIU de cobre resolve emergência E vira método de longo prazo",
      ],
      desvantagens: [
        "A pílula protege bem menos que os métodos regulares",
        "Bagunça o ciclo do mês seguinte",
        "Não protege contra ISTs — busque testagem",
        "Repetir com frequência sinaliza que o método regular precisa mudar",
      ],
      atencoes: [
        "Não é abortivo: não interrompe gravidez já existente (OMS e Ministério da Saúde)",
        "Se a menstruação não vier em até 3 semanas depois da pílula, faça teste de gravidez",
        "Violência sexual: procure a UBS ou o hospital imediatamente — há atendimento completo, gratuito e sigiloso",
      ],
      fontes: [
        { nome: "Ministério da Saúde", detalhe: "A contracepção de emergência é distribuída gratuitamente pelo SUS e deve ser acompanhada de orientação sobre métodos regulares." },
        { nome: "OMS — Emergency Contraception", detalhe: "Levonorgestrel até 120h (ideal 72h); DIU de cobre é a modalidade mais eficaz." },
        { nome: "Cochrane (2019), PMID 30661244", detalhe: "Revisão dos métodos de emergência: o levonorgestrel é mais eficaz e tem menos efeitos colaterais que o método de Yuzpe." },
      ],
      faq: [
        { pergunta: "Tomar várias vezes faz mal?", resposta: "Não há evidência de dano à saúde nem à fertilidade futura. O problema é prático: é menos eficaz que métodos regulares e desregula o ciclo. Repetiu duas vezes? Marque consulta para escolher um método contínuo." },
        { pergunta: "A pílula do dia seguinte mata um embrião?", resposta: "Não. A OMS e o Ministério da Saúde são claros: o levonorgestrel adia a ovulação; não interrompe uma gravidez já em curso e não afeta um embrião implantado." },
      ],
      relacionados: ["pilula-combinada", "diu-cobre", "camisinha-masculina"],
    },
    {
      slug: "mela",
      nome: "Amamentação (MELA)",
      categoria: "feminino",
      imagem: "images/metodos/mela.png",
      cor: "#A8734B",
      resumo:
        "A amamentação exclusiva em livre demanda funciona como contraceptivo nos primeiros meses — o chamado MELA.",
      eficaciaPerfeita: 98,
      eficaciaUsoComum: 98,
      duracaoTexto: "Até 6 meses pós-parto",
      duracaoMeses: 6,
      hormonal: false,
      protegeIST: false,
      usoContinuo: true,
      requisitaReceita: false,
      disponivelSUS: true,
      custoTexto: "Gratuito — exige apenas as condições do método",
      inicioEfeito: "Protege desde o parto enquanto as três condições do método estiverem valendo.",
      comoFunciona:
        "A sucção frequente do peito inibe o hormônio responsável pela ovulação (a prolactina mantém-se alta e o ciclo fica 'adormecido' — amenorreia da lactação). É fisiologia, não hormônio de medicamento: quando a amamentação diminui, a ovulação volta sem aviso.",
      comoUsa:
        "O MELA vale 98% SOMENTE com as três condições juntas: (1) bebê com menos de 6 meses; (2) amenorreia — nenhuma menstruação desde o parto; (3) amamentação exclusiva em livre demanda, dia e noite, sem fórmula nem mamadeira. Uma das três falhou? Já é hora de outro método.",
      efeitosColaterais: [],
      vantagens: [
        "Gratuito e sem qualquer efeito colateral",
        "Beneficia o bebê (aleitamento exclusivo é recomendado até os 6 meses)",
        "Não interfere no leite nem na recuperação pós-parto",
      ],
      desvantagens: [
        "Proteção acaba silenciosamente: menstruar ou completar 6 meses encerra o método",
        "Exige amamentação rígida — coleta de leite e fórmula quebram a condição",
        "Não protege contra ISTs",
      ],
      atencoes: [
        "Ao completar 6 meses ou ao menor sinal de menstruação, inicie outro método — mesmo continuando a amamentar",
        "Não protege contra infecções sexualmente transmissíveis",
      ],
      fontes: [
        { nome: "Ministério da Saúde", detalhe: "O MELA é reconhecido oficialmente como método contraceptivo pós-parto nas diretrizes de saúde sexual e reprodutiva do SUS." },
        { nome: "Contraceptive Technology (21ª ed.)", detalhe: "Cerca de 98% de eficácia nos primeiros 6 meses quando as três condições são cumpridas ao mesmo tempo." },
        { nome: "OMS — Critérios Médicos de Elegibilidade", detalhe: "Lactação e amenorreia: método natural válido para os primeiros 6 meses pós-parto." },
      ],
      faq: [
        { pergunta: "Posso confiar só na amamentação?", resposta: "Se as três condições estiverem sendo cumpridas à risca, sim — 98% de eficácia. Mas a janela fecha sem aviso: retornou a menstruação, o bebê completou 6 meses ou você introduziu fórmula, escolha outro método imediatamente." },
        { pergunta: "Amamentando, que método hormonal posso usar?", resposta: "Métodos só de progestagênio (minipílula, implante, injetável trimestral e DIU hormonal) são compatíveis com lactação. A pílula combinada com estrogênio só entra depois de ~6 meses ou quando o leite já está bem estabelecido — converse com a equipe de saúde." },
      ],
      relacionados: ["minipilula", "implante", "sintotermico"],
    },
    {
      slug: "sintotermico",
      nome: "MEF Sintotérmico",
      categoria: "feminino",
      imagem: "images/metodos/sintotermico.png",
      cor: "#55663C",
      resumo:
        "O método de fertilidade mais completo: cruza temperatura basal, muco cervical e colo do útero para mapear a janela fértil.",
      eficaciaPerfeita: 99.6,
      eficaciaUsoComum: 87,
      duracaoTexto: "Observação diária contínua",
      duracaoMeses: null,
      hormonal: false,
      protegeIST: false,
      usoContinuo: true,
      requisitaReceita: false,
      disponivelSUS: false,
      custoTexto: "R$ 30–80 (termômetro basal + caderno de ciclos); cursos opcionais R$ 100–400",
      inicioEfeito:
        "Proteção cresce com o aprendizado: nos primeiros 3 ciclos usa-se abstinência ou barreira em mais dias, por prudência.",
      comoFunciona:
        "Três sinais juntos: a temperatura basal sobe ~0,3°C depois da ovulação (progesterona), o muco cervical muda de textura antes dela e o colo do útero muda de posição/firmeza. Cruzando os três, o método marca com precisão quando a fase fértil começou e quando terminou — dias férteis só existem nesse intervalo.",
      comoUsa:
        "Todos os dias, no acordar (antes de levantar): mede a temperatura basal e anota. Ao longo do dia, observa o muco no papel higiênico ou na roupa e registra (seco, cremoso, claro tipo clara de ovo). Ciclos regulares? A regra das vésperas + pico de muco + 3 dias de temperatura alta definem o mapa. Três dias de temperatura alta confirmam que a ovulação passou.",
      efeitosColaterais: [],
      vantagens: [
        "Sem hormônios, sem dispositivos, sem efeitos",
        "Útil para ENGRAVIDAR também — mostra a janela fértil",
        "Aprofunda o conhecimento do próprio corpo",
        "Com uso correto e boa instrução, falha muito baixa (cerca de 0,4% ao ano)",
      ],
      desvantagens: [
        "Curva de aprendizado de ~3 ciclos com apoio de instrutor(a)",
        "Febre, álcool e madrugadas bagunçam a temperatura",
        "Ciclos irregulares exigem mais dias de cautela",
        "Não protege contra ISTs",
      ],
      atencoes: [
        "Use um aplicativo confiável ou caderno — o registro consistente é a alma do método",
        "Ciclos muito irregulares (SOP, amamentação, perimenopausa) pedem instrução profissional",
        "Não protege contra infecções sexualmente transmissíveis",
      ],
      fontes: [
        { nome: "Peragallo Urrutia et al. (2018), PMID 30095777", detalhe: "Revisão sistemática. O uso comum varia muito conforme a versão e a instrução: falha de 1,8% (Sensiplan), 13,2% (checagem simples, o valor usado aqui) e 11 a 33% (Thyma). Uso perfeito do Sensiplan: 0,4%." },
        { nome: "OMS — Consciência Fértil", detalhe: "Métodos baseados em sinais são aceitos internacionalmente quando há instrução adequada." },
      ],
      faq: [
        { pergunta: "Preciso de termômetro especial?", resposta: "Sim — basal (duas casas decimais, tipo 36,47°C). A variação da ovulação é pequena demais para termômetro comum. Custa pouco e vende em farmácias." },
        { pergunta: "Funciona com ciclo irregular?", resposta: "Funciona, mas com mais dias de abstinência/barreira: sem previsibilidade, confia-se nos sinais do corpo (muco e temperatura) e não no calendário. Instrutor(a) ajuda muito nesse caso." },
      ],
      relacionados: ["billings", "marquette", "dias-fixos"],
    },
    {
      slug: "billings",
      nome: "MEF Billings (muco cervical)",
      categoria: "feminino",
      imagem: "images/metodos/billings.png",
      cor: "#6E7040",
      resumo:
        "O método mais simples de consciência fértil: observa só o muco cervical, sem termômetro nem aparelhos.",
      eficaciaPerfeita: 97,
      eficaciaUsoComum: 77,
      duracaoTexto: "Observação diária contínua",
      duracaoMeses: null,
      hormonal: false,
      protegeIST: false,
      usoContinuo: true,
      requisitaReceita: false,
      disponivelSUS: false,
      custoTexto: "Gratuito (observação) ou cursos opcionais R$ 100–400",
      inicioEfeito: "Proteção cresce com o treino: nos primeiros ciclos, mais dias de abstinência/barreira.",
      comoFunciona:
        "Antes da ovulação, o corpo produz muco cervical cada vez mais elástico e claro (tipo clara de ovo) — sinal da janela fértil. Depois dela, o muco seca ou engrossa. Sem muco úmido, sem óvulo: é a lógica do Billings, desenvolvido na Austrália nos anos 1950–60 e validado em estudos em dezenas de países.",
      comoUsa:
        "Várias vezes ao dia, nota-se a sensação na vulva (seca, úmida, escorregadia) e o muco no papel higiênico — sem introduzir dedos. Registra no caderno. Dias secos ou de muco pegajoso e opaco = baixa fertilidade; qualquer sensação de umidade/escorregadio = dia fértil (abster-se ou usar barreira). A fase de baixa fertilidade só recomeça no 4º dia depois do pico.",
      efeitosColaterais: [],
      vantagens: [
        "Zero custo e zero aparelhos",
        "Serve para regular e irregular (os sinais guiam, não o calendário)",
        "Amamentação e perimenopausa têm variantes próprias do método",
      ],
      desvantagens: [
        "Interpretação subjetiva: exige treino paciente",
        "Corrimentos, medicamentos e excitação podem confundir",
        "Eficácia em uso comum menor que os métodos com temperatura",
        "Não protege contra ISTs",
      ],
      atencoes: [
        "Faça um curso ou aulas com instrutora certificada — o Billings tem rede formal no Brasil",
        "Não protege contra infecções sexualmente transmissíveis",
      ],
      fontes: [
        { nome: "Contraceptive Technology (21ª ed.)", detalhe: "Método da ovulação (Billings): falha de 3% em uso perfeito e 23% em uso comum." },
        { nome: "Peragallo Urrutia et al. (2018), PMID 30095777", detalhe: "Revisão sistemática: falha em uso comum de 10,5 a 33,6%, conforme o estudo." },
        { nome: "World Organisation of the Ovulation Method Billings (WOOMB)", detalhe: "Organização internacional que certifica instrutores e publica os critérios oficiais do método." },
      ],
      faq: [
        { pergunta: "Observar muco é higiênico?", resposta: "Sim — é observação externa, no papel higiênico, sem tocar internamente. É o sinal mais antigo e mais simples do ciclo, e a maioria das pessoas aprende a ler em 2–3 ciclos." },
        { pergunta: "Funciona amamentando?", resposta: "Há uma variante de Billings para lactação (muco de retorno de fertilidade), que exige instrução específica — os padrões de muco pós-parto são diferentes." },
      ],
      relacionados: ["sintotermico", "twoday", "dias-fixos"],
    }
  );
})();
