/* Previva — métodos femininos, parte 3: barreira e espermicidas */
(function () {
  "use strict";

  window.PREVIVA_METODOS.push(
    {
      slug: "camisinha-feminina",
      nome: "Camisinha Feminina (interna)",
      categoria: "feminino",
      imagem: "images/metodos/female-condom.png",
      cor: "#B3402A",
      resumo:
        "Bolsa de nitrilo inserida na vagina antes da relação — único método feminino que também protege contra ISTs.",
      eficaciaPerfeita: 95,
      eficaciaUsoComum: 79,
      duracaoTexto: "Uso único",
      duracaoMeses: null,
      hormonal: false,
      protegeIST: true,
      usoContinuo: false,
      requisitaReceita: false,
      disponivelSUS: true,
      custoTexto: "Gratuita nas UBS; na farmácia R$ 10–20 por unidade",
      inicioEfeito: "Protege a partir do momento em que é corretamente inserida.",
      comoFunciona:
        "Barreira física de nitrilo (não é látex) que impede o contato entre o sêmen e a vagina. Pode ser inserida até 8 horas antes da relação, o que dá liberdade e autonomia.",
      comoUsa:
        "Com as mãos limpas, espreme o anel interno e insere no fundo da vagina (como um absorvente interno). O anel externo cobre a vulva. Guia o pênis para dentro. Após o uso, torce a bolsa, retira e descarta no lixo comum — nunca no vaso.",
      efeitosColaterais: [],
      vantagens: [
        "Protege contra gravidez E ISTs (HIV, sífilis, gonorreia...)",
        "Sem hormônios e sem receita",
        "Pode ser inserida até 8h antes — mais autonomia",
        "Material sem látex (boa para alérgicos)",
        "Gratuita no SUS",
      ],
      desvantagens: [
        "Eficácia em uso comum menor que métodos de longa duração",
        "Pode deslizar ou fazer ruído se mal posicionada",
        "Custo por unidade no mercado privado",
      ],
      atencoes: [
        "Nunca use camisinha interna e externa ao mesmo tempo — o atrito pode romper ambas",
        "Verifique a validade e integridade da embalagem",
      ],
      fontes: [
        { nome: "Ministério da Saúde", detalhe: "Camisinha feminina é distribuída gratuitamente nas UBS e oferece dupla proteção (gravidez + ISTs)." },
        { nome: "CDC — Effectiveness of Family Planning Methods", detalhe: "Preservativo interno: 79% de eficácia em uso comum, 95% em uso perfeito." },
      ],
      faq: [
        { pergunta: "Pode colocar horas antes?", resposta: "Sim — até 8 horas antes da relação. Essa é uma das grandes vantagens: você se organiza antes, sem interromper o momento." },
        { pergunta: "É segura contra HIV?", resposta: "Sim, quando usada corretamente desde o início da relação. O nitrilo é resistente e serve também para quem tem alergia a látex." },
      ],
      relacionados: ["camisinha-masculina", "diafragma", "diu-cobre"],
    },
    {
      slug: "diafragma",
      nome: "Diafragma",
      categoria: "feminino",
      imagem: "images/metodos/diaphragm.png",
      cor: "#2F5A57",
      resumo:
        "Barreira de silicone reutilizável, sempre com espermicida — método sem hormônios que você controla.",
      eficaciaPerfeita: 84,
      eficaciaUsoComum: 83,
      duracaoTexto: "Uso na relação; dura até 2 anos",
      duracaoMeses: null,
      hormonal: false,
      protegeIST: false,
      usoContinuo: false,
      requisitaReceita: true,
      disponivelSUS: true,
      custoTexto: "Gratuito no SUS, conforme a oferta local; na rede privada R$ 100–300; reutilizável",
      inicioEfeito: "Protege enquanto estiver corretamente posicionado com espermicida.",
      comoFunciona:
        "Cúpula de silicone que cobre o colo do útero, bloqueando fisicamente a passagem dos espermatozoides. O espermicida aplicado antes neutraliza os que ficarem na borda.",
      comoUsa:
        "Aplica geleia espermicida no diafragma e insere cobrindo o colo do útero — até 2 horas antes da relação. Deve permanecer por no mínimo 6 horas após o sexo e no máximo 24 horas no total. A cada relação nova, reaplica-se espermicida (sem retirar). Após o uso, lava e guarda para reutilizar.",
      efeitosColaterais: [
        "Possível irritação pelo espermicida (rara)",
        "Risco de infecção urinária em pessoas predispostas",
      ],
      vantagens: [
        "Sem hormônios",
        "Reutilizável por até 2 anos",
        "Só é usado na hora da relação",
        "Não interfere no ciclo menstrual",
      ],
      desvantagens: [
        "Exige treino de inserção e disciplina",
        "Eficácia menor que LARCs",
        "Moldagem exige avaliação (tamanho ideal)",
        "Não protege contra ISTs",
      ],
      atencoes: [
        "Está na lista oficial do SUS, mas a oferta varia: confirme na sua UBS",
        "Sempre use com espermicida — o diafragma sozinho tem eficácia muito menor",
        "Não protege contra infecções sexualmente transmissíveis",
      ],
      fontes: [
        { nome: "Ministério da Saúde — Programa Saúde da Mulher (jun/2026)", detalhe: "Diafragma de 60 a 85 mm na lista de métodos adquiridos para o SUS." },
        { nome: "Contraceptive Technology (21ª ed.) / CDC", detalhe: "Diafragma com espermicida: 83% de eficácia em uso comum, 84% em uso perfeito." },
        { nome: "OMS — Anticoncepção Hormonal e de Barreira", detalhe: "Métodos de barreira são opções seguras para pessoas que evitam hormônios, com boa tolerabilidade." },
      ],
      faq: [
        { pergunta: "Dá para sentir durante a relação?", resposta: "A maioria das pessoas e parceiros não sente quando está bem posicionado. Se incomodar, vale revisar o tamanho na consulta — os modelos variam." },
        { pergunta: "Posso engravidar depois de usar?", resposta: "Sim, sem qualquer impacto na fertilidade. O diafragma é uma barreira física removível, sem efeito residual." },
      ],
      relacionados: ["camisinha-feminina", "capuz-cervical", "espermicidas"],
    },
    {
      slug: "capuz-cervical",
      nome: "Capuz Cervical",
      categoria: "feminino",
      imagem: "images/metodos/capuz-cervical.png",
      cor: "#6E7040",
      resumo:
        "Cupinha de silicone que veda só o colo do útero, com espermicida — primo menor do diafragma, sem hormônios.",
      eficaciaPerfeita: 91,
      eficaciaUsoComum: 84,
      duracaoTexto: "Uso na relação; o capuz dura até 1 ano",
      duracaoMeses: null,
      hormonal: false,
      protegeIST: false,
      usoContinuo: false,
      requisitaReceita: true,
      disponivelSUS: false,
      custoTexto: "R$ 120–280 o kit (capuz + espermicida); reutilizável",
      inicioEfeito: "Protege enquanto estiver corretamente posicionado com espermicida.",
      comoFunciona:
        "O capuz é uma cupinha de silicone com borda firme que se prende por sucção sobre o colo do útero, formando uma barreira física contra os espermatozoides. O espermicida dentro da cúpula neutraliza quem chegar perto. Como cobre menos área que o diafragma, o encaixe correto no colo é o segredo da eficácia.",
      comoUsa:
        "Enche a cúpula 1/3 com espermicida e insere dobrado, prendendo sobre o colo do útero — pode ser feito até 40 horas antes da relação. Precisa ficar no mínimo 6 horas depois do sexo, sem passar de 48 horas no total. A cada relação nova, checa a posição (sem retirar). Depois do uso, lava com água e sabão neutro e guarda na caixinha.",
      efeitosColaterais: [
        "Irritação local pelo espermicida (rara)",
        "Mal-estar por encaixe errado (ajusta com prática)",
      ],
      vantagens: [
        "Sem hormônios e sem efeito no ciclo",
        "Pode ser inserido horas antes da relação",
        "Reutilizável — custo por uso baixo",
        "Menor que o diafragma: algumas pessoas acham mais confortável",
      ],
      desvantagens: [
        "Eficácia cai bastante para quem já teve parto vaginal (uso comum próximo de 68%)",
        "Encaixe no colo exige treino com profissional",
        "Nem todo tamanho serve toda anatomia",
        "Não protege contra ISTs",
      ],
      atencoes: [
        "Quem já teve parto vaginal deve conversar sobre a eficácia menor do capuz antes de escolher",
        "Não protege contra infecções sexualmente transmissíveis",
      ],
      fontes: [
        { nome: "Trussell — Contraceptive failure in the United States (2004)", detalhe: "Estimativas antigas, feitas com o capuz Prentif: 84% (uso comum) e 91% (perfeito) em quem nunca teve parto; 68% e 74% em quem já teve. As tabelas atuais não trazem mais o capuz." },
        { nome: "Cochrane (2002), PMID 12519602", detalhe: "O capuz Prentif foi tão eficaz quanto o diafragma; o modelo de silicone FemCap, não." },
      ],
      faq: [
        { pergunta: "Qual a diferença para o diafragma?", resposta: "Os dois são de silicone e usam espermicida. O diafragma cobre o colo apoiando-se nas paredes da vagina; o capuz é uma cupinha menor que se prende por sucção direto no colo do útero. Quem tem cúpula vaginal muito baixa ou prolapso costuma se adaptar melhor ao capuz — e vice-versa." },
        { pergunta: "Posso usar absorvente interno junto?", resposta: "Sim, mas com cuidado: o absorvente pode deslocar o capuz ao ser retirado. Prefira absorvente externo ou cheque a posição do capuz depois de remover o absorvente." },
      ],
      relacionados: ["diafragma", "espermicidas", "camisinha-feminina"],
    },
    {
      slug: "espermicidas",
      nome: "Espermicidas",
      categoria: "feminino",
      imagem: "images/metodos/espermicidas.png",
      cor: "#8A5A44",
      resumo:
        "Gel, óvulos ou filmes que desativam os espermatozoides — quase sempre usados junto de outro método de barreira.",
      eficaciaPerfeita: 84,
      eficaciaUsoComum: 79,
      duracaoTexto: "Uso a cada relação",
      duracaoMeses: null,
      hormonal: false,
      protegeIST: false,
      usoContinuo: false,
      requisitaReceita: false,
      disponivelSUS: false,
      custoTexto: "R$ 20–60 por embalagem; fácil de encontrar em farmácias",
      inicioEfeito: "Protege logo após a aplicação correta, a cada relação.",
      comoFunciona:
        "O princípio ativo (nonoxinol-9, na maioria dos produtos) rompe a membrana dos espermatozoides, imobilizando-os em segundos. É uma barreira química, não física — por isso a eficácia sozinha é baixa e o uso combinado com barreira (diafragma, capuz, camisinha) é o esperado.",
      comoUsa:
        "Aplica-se no fundo da vagina até 30 minutos antes da relação (gel e óvulos) ou diretamente no diafragma/capuz. A cada nova relação, reaplica. Filmes dissolvidos levam ~15 minutos para agir. Siga o relógio da bula: cada formato tem a própria janela de tempo.",
      efeitosColaterais: [
        "Irritação vaginal ou anal em pessoas sensíveis",
        "Uso frequente de nonoxinol-9 pode aumentar risco de lesões microscópicas",
      ],
      vantagens: [
        "Sem hormônios, sem receita, vendido sem complicação",
        "Potencializa qualquer método de barreira",
        "Lubrifica — algumas pessoas gostam do efeito",
      ],
      desvantagens: [
        "Eficácia baixa quando usado sozinho (79% em uso comum)",
        "Precisa reaplicar a cada relação",
        "Não protege contra ISTs — e irritação pode até facilitar infecções",
      ],
      atencoes: [
        "Use como companheiro de diafragma, capuz ou camisinha — não como método único",
        "Não protege contra infecções sexualmente transmissíveis",
      ],
      fontes: [
        { nome: "Contraceptive Technology (21ª ed.) / CDC", detalhe: "Espermicidas usados sozinhos: 79% de eficácia em uso comum e 84% em uso perfeito." },
        { nome: "OMS — Anticoncepção Hormonal e de Barreira", detalhe: "Recomendação histórica: espermicida associado a barreira, nunca como única proteção para quem não pode engravidar." },
      ],
      faq: [
        { pergunta: "Espermicida substitui a camisinha?", resposta: "Não. Ele não protege contra ISTs e, sozinho, tem eficácia modesta contra gravidez. Seu papel é reforçar barreiras físicas." },
        { pergunta: "Qual formato é melhor: gel, óvulo ou filme?", resposta: "Gel age rápido e é o mais fácil de dosar; óvulos são práticos de carregar; filmes são discretos mas demoram ~15 minutos para dissolver. Todos têm eficácia parecida quando usados certinho." },
      ],
      relacionados: ["diafragma", "capuz-cervical", "esponja"],
    },
    {
      slug: "esponja",
      nome: "Esponja Vaginal",
      categoria: "feminino",
      imagem: "images/metodos/esponja.png",
      cor: "#B08142",
      resumo:
        "Esponjinha de espuma com espermicida embutido que veda o colo do útero — barreira e química em um produto só.",
      eficaciaPerfeita: 91,
      eficaciaUsoComum: 86,
      duracaoTexto: "Uso a cada relação (até 24h de cobertura)",
      duracaoMeses: null,
      hormonal: false,
      protegeIST: false,
      usoContinuo: false,
      requisitaReceita: false,
      disponivelSUS: false,
      custoTexto: "R$ 15–40 por unidade (uso único); importada no Brasil",
      inicioEfeito: "Protege assim que corretamente posicionada; uma esponja cobre até 24 horas de relações.",
      comoFunciona:
        "A esponja de poliuretano libera espermicida continuamente e, ao mesmo tempo, cobre fisicamente o colo do útero. É barreira + química em um único descartável — sem precisar aplicar gel separado.",
      comoUsa:
        "Molha a esponja com água limpa (ativa o espermicida), comprime e insere com o lado da alcinha para baixo, cobrindo o colo do útero. Vale por até 24 horas e para quantas relações acontecerem nesse período. Após a última, espera 6 horas antes de retirar e joga fora — nunca reutilizar.",
      efeitosColaterais: [
        "Irritação pelo espermicida (rara)",
        "Dificuldade para retirar se mal posicionada (puxe pela alcinha)",
      ],
      vantagens: [
        "Comprada sem receita e fácil de usar",
        "Uma aplicação cobre várias relações em até 24h",
        "Sem hormônios e não interfere no ciclo",
      ],
      desvantagens: [
        "Eficácia menor para quem já teve parto vaginal (uso comum próximo de 73%)",
        "Não protege contra ISTs",
        "Difícil de encontrar no Brasil (geralmente importada)",
        "Custo por uso mais alto que diafragma reutilizável",
      ],
      atencoes: [
        "Não deixe por mais de 30 horas — risco raro de síndrome do choque tóxico",
        "Não protege contra infecções sexualmente transmissíveis",
      ],
      fontes: [
        { nome: "Contraceptive Technology (21ª ed.) / CDC", detalhe: "Esponja: 86% em uso comum e 91% em uso perfeito para quem nunca teve parto; 73% e 80% para quem já teve." },
        { nome: "Cochrane (2003), PMID 12521652", detalhe: "Nos dois ensaios que as compararam, a esponja protegeu menos que o diafragma." },
      ],
      faq: [
        { pergunta: "A esponja substitui o diafragma?", resposta: "É uma alternativa mais simples (não exige moldagem nem gel separado), mas é descartável e um pouco menos eficaz em quem já teve parto vaginal. O diafragma reutilizável costuma sair mais barato no longo prazo." },
        { pergunta: "Dá para sentir durante a relação?", resposta: "Quando bem posicionada no fundo da vagina, a maioria das pessoas e parceiros não sente. Se incomodar, provavelmente não está profunda o suficiente." },
      ],
      relacionados: ["espermicidas", "diafragma", "capuz-cervical"],
    }
  );
})();
