/* Previva — métodos femininos, parte 2: implante, injeção, anel e adesivo */
(function () {
  "use strict";

  window.PREVIVA_METODOS.push(
    {
      slug: "implante",
      nome: "Implante Contraceptivo (Subdérmico)",
      categoria: "feminino",
      imagem: "images/metodos/implant.png",
      cor: "#C4756B",
      resumo:
        "Pequena haste de 4 cm colocada sob a pele do braço — o método mais eficaz do mundo, com 3 anos de proteção.",
      eficaciaPerfeita: 99.9,
      eficaciaUsoComum: 99.9,
      duracaoTexto: "Até 3 anos",
      duracaoMeses: 36,
      hormonal: true,
      protegeIST: false,
      usoContinuo: true,
      requisitaReceita: true,
      disponivelSUS: true,
      custoTexto: "Gratuito no SUS (desde 2025); na rede privada pode chegar a cerca de R$ 4.000 (procedimento incluso)",
      inicioEfeito:
        "Imediato se inserido até o 5º dia do ciclo; depois, usar camisinha por 7 dias.",
      comoFunciona:
        "A haste libera etonogestrel de forma contínua, impedindo a ovulação e espessando o muco cervical. É a forma hormonal mais eficaz disponível: cerca de 1 gravidez a cada 1.000 usuárias por ano.",
      comoUsa:
        "Com anestesia local, o profissional insere a haste sob a pele do braço em minutos — sem pontos. A retirada é igualmente simples. No Brasil o dispositivo disponível é o Implanon NXT (Organon), de etonogestrel 68 mg — no exterior também conhecido como Nexplanon. Depois da inserção, não há nada para lembrar até o fim dos 3 anos.",
      efeitosColaterais: [
        "Irregularidade menstrual (efeito mais comum)",
        "Em alguns casos, menstruação prolongada ou ausente",
        "Dor de cabeça",
        "Alterações de humor",
        "Equimose no local da inserção",
      ],
      vantagens: [
        "Eficácia máxima — o método mais eficaz existente",
        "Nada para lembrar por 3 anos",
        "Incorporado ao SUS em 2025, gratuito para 14–49 anos",
        "Discreto: quase imperceptível ao toque",
      ],
      desvantagens: [
        "Padrão de sangramento imprevisível",
        "Remoção exige procedimento (rápido) com profissional",
        "Não protege contra ISTs",
      ],
      atencoes: [
        "Não protege contra infecções sexualmente transmissíveis",
        "Se não conseguir sentir a haste sob a pele, use camisinha e procure o serviço de saúde",
      ],
      fontes: [
        { nome: "Ministério das Mulheres (gov.br, set/2026)", detalhe: "Implanon incorporado ao SUS em 2025, destinado a adolescentes e mulheres de 14 a 49 anos, conforme avaliação clínica." },
        { nome: "Agência Brasil (abr/2026)", detalhe: "SUS qualifica profissionais para ampliar oferta: 1,3 milhão de implantes subdérmicos previstos para 2026." },
        { nome: "CDC — Effectiveness of Family Planning Methods", detalhe: "Implante contraceptivo: o método reversível mais eficaz (falha de cerca de 0,1% ao ano)." },
        { nome: "CDC — U.S. Medical Eligibility Criteria, 2024", detalhe: "Implante durante a amamentação: categorias 1 e 2, ou seja, pode ser usado inclusive nas primeiras semanas após o parto." },
      ],
      faq: [
        { pergunta: "O implante aparece no braço?", resposta: "É uma haste fina e flexível de 4 cm que fica logo abaixo da pele. Pode ser levemente perceptível ao toque, mas geralmente passa despercebido visualmente." },
        { pergunta: "Posso usar o implante se estiver amamentando?", resposta: "Sim. Por conter apenas progestogênio, o implante fica nas categorias 1 e 2 do CDC (U.S. MEC 2024) durante a amamentação: pode ser usado, inclusive nas primeiras semanas. Estudos não mostram redução do leite. O momento de colocar é decidido com a equipe de saúde." },
        { pergunta: "Qual é a marca do implante disponível no Brasil?", resposta: "O produto ofertado é o Implanon NXT (Organon), bastão de etonogestrel 68 mg — no mercado internacional também aparece como Nexplanon. Desde 2025 o implante é distribuído gratuitamente pelo SUS nas UBS, conforme avaliação de um profissional." },
        { pergunta: "E se eu quiser engravidar antes dos 3 anos?", resposta: "Basta procurar o serviço de saúde para remover a haste. A fertilidade volta normalmente em poucos ciclos — o implante não causa infertilidade." },
      ],
      relacionados: ["diu-hormonal", "diu-cobre", "injecao"],
    },
    {
      slug: "injecao",
      nome: "Injeção Anticoncepcional",
      categoria: "feminino",
      imagem: "images/metodos/injection.png",
      cor: "#9C6B25",
      resumo:
        "Aplicação mensal ou trimestral com alta eficácia — ideal para quem não quer lembrar todos os dias.",
      eficaciaPerfeita: 99.8,
      eficaciaUsoComum: 96,
      duracaoTexto: "Mensal ou trimestral",
      duracaoMeses: 3,
      hormonal: true,
      protegeIST: false,
      usoContinuo: true,
      requisitaReceita: true,
      disponivelSUS: true,
      custoTexto: "R$ 15–70 por aplicação; gratuito no SUS",
      inicioEfeito:
        "Mensal: se aplicada até o 5º dia do ciclo, protege de imediato. Trimestral: se iniciada depois do 7º dia do ciclo, use camisinha por 7 dias.",
      comoFunciona:
        "A versão mensal combina estrogênio e progestagênio; a trimestral (acetato de medroxiprogesterona) contém só progestagênio e age impedindo a ovulação.",
      comoUsa:
        "Aplicação intramuscular ou subcutânea feita por profissional de saúde (ou autoaplicação orientada). Mensal: a cada 30 dias. Trimestral: a cada 12 semanas. É importante respeitar o calendário das doses.",
      efeitosColaterais: [
        "Irregularidade menstrual",
        "Ganho de peso em algumas pessoas (versão trimestral)",
        "Dor de cabeça",
        "Alterações de humor",
        "Atraso na volta da fertilidade após suspender (trimestral: até 6–12 meses)",
      ],
      vantagens: [
        "Sem rotina diária",
        "Discreta",
        "Boa opção para quem esquece a pílula",
        "Disponível gratuitamente no SUS",
      ],
      desvantagens: [
        "Não dá para interromper a dose (a substância permanece no corpo)",
        "Volta da fertilidade pode demorar na versão trimestral",
        "Não protege contra ISTs",
      ],
      atencoes: [
        "Uso prolongado da injeção trimestral pode reduzir a densidade óssea — converse sobre o tempo total de uso com o profissional",
        "Não protege contra infecções sexualmente transmissíveis",
      ],
      fontes: [
        { nome: "Ministério da Saúde", detalhe: "Anticoncepcionais injetáveis mensais e trimestrais são distribuídos gratuitamente pelo SUS." },
        { nome: "CDC — Effectiveness of Family Planning Methods", detalhe: "Injetável trimestral: 96% de eficácia em uso comum, 99,8% em uso perfeito." },
      ],
      faq: [
        { pergunta: "Qual a diferença entre a mensal e a trimestral?", resposta: "A mensal combina dois hormônios (como a pílula) e mantém ciclos mais regulares. A trimestral tem só progestagênio, dura 12 semanas, mas pode causar mais irregularidade e atrasar a volta da fertilidade após suspensão." },
        { pergunta: "Posso tomar a injeção em casa?", resposta: "Algumas versões subcutâneas permitem autoaplicação após orientação da equipe de saúde. As intramusculares devem ser aplicadas por profissional." },
      ],
      relacionados: ["pilula-combinada", "implante", "anel-vaginal"],
    },
    {
      slug: "anel-vaginal",
      nome: "Anel Vaginal",
      categoria: "feminino",
      imagem: "images/metodos/ring.png",
      cor: "#6B3A52",
      resumo:
        "Anel flexível que a própria pessoa insere na vagina e troca uma vez por mês — hormônios sem pílula diária.",
      eficaciaPerfeita: 99.7,
      eficaciaUsoComum: 93,
      duracaoTexto: "Troca mensal",
      duracaoMeses: null,
      hormonal: true,
      protegeIST: false,
      usoContinuo: true,
      requisitaReceita: true,
      disponivelSUS: false,
      custoTexto: "R$ 60–120/mês; não disponível no SUS",
      inicioEfeito:
        "Inserido até o 5º dia do ciclo protege de imediato; caso contrário, usar camisinha nos primeiros 7 dias.",
      comoFunciona:
        "O anel libera estrogênio e progestagênio absorvidos pela mucosa vaginal, impedindo a ovulação e espessando o muco cervical. As doses hormonais são mais baixas que as da pílula.",
      comoUsa:
        "Com as mãos limpas, comprime o anel e insere na vagina; permanece por 3 semanas. No dia da troca, remove-se (enganchando o dedo na borda), faz-se 1 semana de pausa e insere-se o novo. A posição exata não precisa ser perfeita — só precisa ficar confortável.",
      efeitosColaterais: [
        "Aumento de corrimento vaginal",
        "Náusea leve no início",
        "Sensibilidade nos seios",
        "Dor de cabeça",
      ],
      vantagens: [
        "Só uma lembrança por mês",
        "Doses hormonais menores que a pílula",
        "Não depende do estômago (vômito não anula a dose)",
        "Você mesmo(a) administra o método",
      ],
      desvantagens: [
        "Custo mensal mais alto; fora do SUS",
        "Pode sair do lugar (vale conferir de vez em quando)",
        "Não protege contra ISTs",
      ],
      atencoes: [
        "Mesmas contraindicações do estrogênio: fumantes 35+, histórico de trombose, enxaqueca com aura",
        "Não protege contra infecções sexualmente transmissíveis",
      ],
      fontes: [
        { nome: "CDC — Effectiveness of Family Planning Methods", detalhe: "Anel vaginal: 93% de eficácia em uso comum, 99,7% em uso perfeito." },
        { nome: "OMS — Critérios Médicos de Elegibilidade", detalhe: "Combinados hormonais vaginais seguem as mesmas regras de segurança da pílula combinada." },
      ],
      faq: [
        { pergunta: "Dá para sentir o anel durante a relação?", resposta: "Geralmente não — a maioria das pessoas e parceiros não sente. Se incomodar, é possível removê-lo por até 3 horas e recolocá-lo (lave com água antes de reinserir)." },
        { pergunta: "O anel saiu. O que fazer?", resposta: "Enxágue com água morna e reinsira imediatamente. Se ficou fora por até 3 horas, a proteção segue valendo. Mais que isso, use camisinha pelos próximos 7 dias e confira a bula: na 3ª semana a orientação muda." },
      ],
      relacionados: ["pilula-combinada", "adesivo", "diu-hormonal"],
    },
    {
      slug: "adesivo",
      nome: "Adesivo Anticoncepcional",
      categoria: "feminino",
      imagem: "images/metodos/patch.png",
      cor: "#55663C",
      resumo:
        "Adesivo fino aplicado na pele que troca uma vez por semana — praticidade sem injeção nem pílula.",
      eficaciaPerfeita: 99.7,
      eficaciaUsoComum: 93,
      duracaoTexto: "Troca semanal",
      duracaoMeses: null,
      hormonal: true,
      protegeIST: false,
      usoContinuo: true,
      requisitaReceita: true,
      disponivelSUS: false,
      custoTexto: "R$ 80–150/mês; não disponível no SUS",
      inicioEfeito:
        "Aplicado até o 5º dia do ciclo protege de imediato; fora do prazo, usar camisinha por 7 dias.",
      comoFunciona:
        "O adesivo libera estrogênio e progestagênio através da pele, bloqueando a ovulação. A absorção transdérmica mantém hormônios estáveis durante a semana.",
      comoUsa:
        "Aplica 1 adesivo por semana, na nádega, abdômen, parte externa do braço ou costas — rotacionando o local. Depois de 3 semanas, faz-se 1 semana de pausa (menstruação esperada). A pele deve estar limpa, seca e sem irritação.",
      efeitosColaterais: [
        "Irritação na pele do local",
        "Náusea no início",
        "Sensibilidade nos seios",
        "Dor de cabeça",
      ],
      vantagens: [
        "Lembrança apenas semanal",
        "Não é afetado por vômito ou diarreia",
        "Discreto sob roupas",
      ],
      desvantagens: [
        "Custo elevado; não disponível no SUS",
        "Pode descolar (calor, piscina) — verificar diariamente",
        "Não protege contra ISTs",
      ],
      atencoes: [
        "Exposição a doses maiores de estrogênio que a pílula — atenção redobrada para quem tem risco cardiovascular",
        "Não protege contra infecções sexualmente transmissíveis",
      ],
      fontes: [
        { nome: "CDC — Effectiveness of Family Planning Methods", detalhe: "Adesivo: 93% de eficácia em uso comum, 99,7% em uso perfeito." },
        { nome: "Anvisa", detalhe: "Adesivos contraceptivos transdérmicos têm registro no Brasil e exigem prescrição médica." },
      ],
      faq: [
        { pergunta: "Posso usar em qualquer lugar do corpo?", resposta: "Nádega, abdômen, costas e parte externa do braço são os locais aprovados. Evite seios e áreas irritadas ou com muitos pelos." },
        { pergunta: "O adesivo descolou. E agora?", resposta: "Se descolou por menos de 24 horas, reaplique (ou troque) e siga o ciclo normalmente. Mais de 24 horas: comece um novo ciclo de 4 semanas com um adesivo novo e use camisinha nos próximos 7 dias." },
      ],
      relacionados: ["pilula-combinada", "anel-vaginal", "minipilula"],
    }
  );
})();
