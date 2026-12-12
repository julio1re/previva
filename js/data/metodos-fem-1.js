/* Previva — métodos femininos, parte 1: orais e intrauterinos */
(function () {
  "use strict";

  window.PREVIVA_METODOS.push(
    {
      slug: "pilula-combinada",
      nome: "Pílula Combinada",
      categoria: "feminino",
      imagem: "images/metodos/pill.png",
      cor: "#C0402B",
      resumo:
        "Comprimido diário que combina estrogênio e progestagênio para impedir a ovulação. Um dos métodos mais conhecidos do Brasil.",
      eficaciaPerfeita: 99.7,
      eficaciaUsoComum: 93,
      duracaoTexto: "Diária",
      duracaoMeses: null,
      hormonal: true,
      protegeIST: false,
      usoContinuo: true,
      requisitaReceita: true,
      disponivelSUS: true,
      custoTexto: "R$ 10–80/mês na farmácia; gratuito no SUS",
      inicioEfeito:
        "Se iniciada até o 5º dia do ciclo, protege já no primeiro mês; fora desse período, usar camisinha nos primeiros 7 dias.",
      comoFunciona:
        "Os hormônios (etinilestradiol + progestagênio) impedem que os ovários liberem óvulos, tornam o muco cervical mais espesso — dificultando a passagem dos espermatozoides — e afinam o revestimento do útero, reduzindo a chance de implantação.",
      comoUsa:
        "Toma-se 1 comprimido por dia, sempre no mesmo horário. Nas cartelas de 21 comprimidos, faz-se uma pausa de 7 dias; nas de 24+4 ou 28, a pausa é menor ou inexistente. A eficácia depende diretamente da regularidade: esquecimentos são a principal causa de falha.",
      efeitosColaterais: [
        "Náusea nos primeiros meses",
        "Sensibilidade nos seios",
        "Dor de cabeça",
        "Alterações de humor",
        "Escape (mancha) entre menstruações",
      ],
      vantagens: [
        "Ciclos mais regulares e previsíveis",
        "Pode reduzir cólicas e sintomas de TPM",
        "Fertilidade volta rapidamente após suspender",
        "Pode melhorar acne em algumas pessoas",
      ],
      desvantagens: [
        "Exige memória diária (eficácia cai com esquecimentos)",
        "Não protege contra ISTs",
        "Precisa de avaliação médica (pressão, histórico)",
        "Custo mensal contínuo fora do SUS",
      ],
      atencoes: [
        "Contraindicada para fumantes acima de 35 anos e pessoas com histórico de trombose, enxaqueca com aura ou hipertensão não controlada",
        "Não protege contra infecções sexualmente transmissíveis — associe à camisinha",
      ],
      fontes: [
        { nome: "Ministério da Saúde", detalhe: "Saúde sexual e reprodutiva: contracepção — gov.br/saude. A pílula combinada é ofertada gratuitamente pelo SUS." },
        { nome: "CDC — Effectiveness of Family Planning Methods", detalhe: "Uso perfeito: 99,7% | uso comum: 93% (7 em cada 100 pessoas engravidam em um ano)." },
        { nome: "OMS — Critérios Médicos de Elegibilidade", detalhe: "Diretrizes internacionais para escolha segura de métodos hormonais conforme o histórico de saúde." },
      ],
      faq: [
        { pergunta: "Esqueci um comprimido. E agora?", resposta: "Tome o comprimido esquecido assim que lembrar e o próximo no horário normal. Se passaram mais de 24 horas, use camisinha nos próximos 7 dias. Consulte a bula ou um profissional de saúde." },
        { pergunta: "A pílula faz engordar?", resposta: "Estudos não mostram ganho de peso médio significativo causado diretamente pelas pílulas combinadas de baixa dose. Alterações individuais existem e devem ser discutidas na consulta — é válido trocar de método se o corpo não se adaptar." },
        { pergunta: "Posso tomar sem receita?", resposta: "No Brasil a pílula combinada exige prescrição médica. A avaliação é importante: pressão arterial, histórico familiar e exames ajudam a definir se o método é seguro para você." },
      ],
      relacionados: ["minipilula", "anel-vaginal", "adesivo"],
    },
    {
      slug: "minipilula",
      nome: "Minipílula (só progestagênio)",
      categoria: "feminino",
      imagem: "images/metodos/minipill.png",
      cor: "#A85C32",
      resumo:
        "Pílula diária com apenas progestagênio, indicada para quem não pode usar estrogênio, inclusive durante amamentação.",
      eficaciaPerfeita: 99.7,
      eficaciaUsoComum: 93,
      duracaoTexto: "Diária, horário fixo",
      duracaoMeses: null,
      hormonal: true,
      protegeIST: false,
      usoContinuo: true,
      requisitaReceita: true,
      disponivelSUS: true,
      custoTexto: "R$ 20–60/mês na farmácia; gratuito no SUS",
      inicioEfeito:
        "Até o 5º dia do ciclo protege de imediato; a partir do 6º dia, aguarde 48 horas usando camisinha.",
      comoFunciona:
        "O progestagênio espessa o muco cervical, bloqueando a passagem dos espermatozoides, e pode suprimir a ovulação em parte dos ciclos. Não contém estrogênio, por isso tem menos restrições cardiovasculares.",
      comoUsa:
        "1 comprimido por dia, sem pausa entre cartelas, sempre no MESMO horário. A margem de atraso depende do hormônio: 3 horas na de noretisterona (a do SUS), 12 horas na de desogestrel e 24 horas na de drospirenona.",
      efeitosColaterais: [
        "Irregularidade menstrual ou ausência de menstruação",
        "Escape entre ciclos",
        "Dor de cabeça leve",
        "Acne em algumas pessoas",
      ],
      vantagens: [
        "Segura durante a amamentação",
        "Opção para quem tem contraindicação ao estrogênio",
        "Sem risco trombótico associado ao estrogênio",
      ],
      desvantagens: [
        "Janela horária rígida na de noretisterona (atrasos de 3h já reduzem a eficácia)",
        "Menstruações irregulares são comuns",
        "Não protege contra ISTs",
      ],
      atencoes: [
        "A pontualidade é essencial: defina um alarme fixo",
        "Não protege contra infecções sexualmente transmissíveis",
      ],
      fontes: [
        { nome: "Ministério da Saúde", detalhe: "A minipílula fornecida pelo SUS é a de noretisterona 0,35 mg (Programa Saúde da Mulher, lista atualizada em jun/2026)." },
        { nome: "CDC — Effectiveness of Family Planning Methods", detalhe: "Uso perfeito: 99,7% | uso comum: 93%." },
        { nome: "OMS — Critérios Médicos de Elegibilidade", detalhe: "Na amamentação: categoria 2 antes de 6 semanas do parto (benefícios superam riscos) e categoria 1 depois disso (sem restrição)." },
      ],
      faq: [
        { pergunta: "Posso usar amamentando?", resposta: "Sim. Por não conter estrogênio, a minipílula é considerada segura a partir de algumas semanas após o parto e não reduz a produção de leite. Confirme o momento de iniciar com seu médico ou enfermeiro." },
        { pergunta: "Parou de menstruar. É normal?", resposta: "Sim — a ausência de menstruação é um efeito comum e esperado da minipílula e não indica gravidez por si só. Se houver outros sintomas, faça um teste para tranquilizar." },
      ],
      relacionados: ["pilula-combinada", "implante", "injecao"],
    },
    {
      slug: "diu-hormonal",
      nome: "DIU Hormonal (SIU)",
      categoria: "feminino",
      imagem: "images/metodos/hormonal-iud.png",
      cor: "#7E2D3C",
      resumo:
        "Dispositivo em T inserido no útero que libera levonorgestrel. Um dos métodos mais eficazes que existem, com duração de até 5 anos.",
      eficaciaPerfeita: 99.8,
      eficaciaUsoComum: 99.8,
      duracaoTexto: "Até 5 anos",
      duracaoMeses: 60,
      hormonal: true,
      protegeIST: false,
      usoContinuo: true,
      requisitaReceita: true,
      disponivelSUS: true,
      custoTexto: "Gratuito no SUS; na rede privada R$ 900–2.500 (inserção inclusa)",
      inicioEfeito: "Protege imediatamente se inserido até o 7º dia do ciclo.",
      comoFunciona:
        "O sistema intrauterino libera levonorgestrel localmente: espessa o muco cervical, inibe a passagem dos espermatozoides e adelgaça o endométrio. Em muitos ciclos a ovulação continua acontecendo, mas a fecundação é bloqueada.",
      comoUsa:
        "Um profissional de saúde treinado insere o dispositivo em procedimento rápido no consultório. Depois disso, não há nada a lembrar no dia a dia — apenas conferir os fios periodicamente e retornar às consultas de acompanhamento.",
      efeitosColaterais: [
        "Irregularidade menstrual nos primeiros 3–6 meses",
        "Espinhas e sensibilidade nos seios",
        "Cólicas leves após a inserção",
        "Em muitos casos, menstruação escassa ou ausente com o tempo",
      ],
      vantagens: [
        "Eficiência máxima sem depender de memória diária",
        "Reduz cólicas e fluxo — usada até no tratamento de endometriose",
        "Reversível: fertilidade volta meses após a retirada",
        "Custo-benefício excelente no longo prazo",
      ],
      desvantagens: [
        "Inserção pode causar dor e cólicas (analgésicos ajudam)",
        "Irregularidades no primeiro semestre",
        "Não protege contra ISTs",
      ],
      atencoes: [
        "Não protege contra infecções sexualmente transmissíveis — use camisinha se necessário",
        "Procure serviço de saúde se sentir dor intensa persistente, febre ou corrimento com odor após a inserção",
      ],
      fontes: [
        { nome: "Ministério das Mulheres (gov.br, set/2026)", detalhe: "O DIU é ofertado gratuitamente pelo SUS para mulheres de todas as idades, inclusive adolescentes e quem nunca teve filhos." },
        { nome: "CDC — Effectiveness of Family Planning Methods", detalhe: "Eficácia de 99,8% em uso comum e perfeito — entre os mais eficazes." },
        { nome: "OMS — Critérios Médicos de Elegibilidade", detalhe: "SIU de levonorgestrel classificado como LARC de alta eficácia e segurança." },
      ],
      faq: [
        { pergunta: "Dói colocar o DIU?", resposta: "A maioria sente cólica de intensidade variável durante a inserção, que dura poucos minutos. Tomar analgésico antes e pedir orientação sobre técnica de alívio ajuda. Se preferir, converse sobre opções de manejo da dor na unidade." },
        { pergunta: "Preciso checar todo mês?", resposta: "Não. A checagem recomendada é simples: após cada menstruação, tocar os fios no fundo da vagina. Consultas de rotina seguem o calendário da unidade de saúde." },
      ],
      relacionados: ["diu-cobre", "implante", "pilula-combinada"],
    },
    {
      slug: "diu-cobre",
      nome: "DIU de Cobre",
      categoria: "feminino",
      imagem: "images/metodos/copper-iud.png",
      cor: "#C08A2D",
      resumo:
        "Dispositivo de cobre sem nenhum hormônio, com até 10 anos de proteção contínua.",
      eficaciaPerfeita: 99.4,
      eficaciaUsoComum: 99.2,
      duracaoTexto: "Até 10 anos",
      duracaoMeses: 120,
      hormonal: false,
      protegeIST: false,
      usoContinuo: true,
      requisitaReceita: false,
      disponivelSUS: true,
      custoTexto: "Gratuito no SUS; na rede privada R$ 500–1.500 (inserção inclusa)",
      inicioEfeito:
        "Imediato: pode até funcionar como contracepção de emergência quando inserido até 5 dias após relação sem proteção.",
      comoFunciona:
        "O cobre cria uma reação inflamatória local tóxica para espermatozoides e óvulos: prejudica a mobilidade e a viabilidade dos espermatozoides e impede a fecundação. Sem hormônios — o ciclo menstrual segue funcionando como sempre.",
      comoUsa:
        "Inserido por médico ou enfermeiro capacitado na UBS ou clínica. Não exige lembrança diária. O acompanhamento é de rotina, como qualquer consulta ginecológica.",
      efeitosColaterais: [
        "Fluxo menstrual mais abundante nos primeiros meses",
        "Cólicas mais fortes, sobretudo no início",
        "Manchas entre menstruações",
      ],
      vantagens: [
        "Sem hormônios — sem efeitos hormonais",
        "Longa duração: até 10 anos",
        "Aprovado para adolescentes e quem nunca teve filhos no SUS",
        "Fertilidade retorna imediatamente após retirada",
      ],
      desvantagens: [
        "Pode aumentar fluxo e cólicas",
        "Não protege contra ISTs",
        "Inserção pode ser desconfortável",
      ],
      atencoes: [
        "Não protege contra infecções sexualmente transmissíveis",
        "Fluxo muito intenso prolongado merece avaliação médica",
      ],
      fontes: [
        { nome: "Ministério das Mulheres (gov.br, set/2026)", detalhe: "Guia oficial dos métodos gratuitos do SUS: DIU de cobre disponível para todas as idades, inclusive adolescentes." },
        { nome: "CDC — Effectiveness of Family Planning Methods", detalhe: "IUD de cobre: 99,2% de eficácia em uso comum." },
        { nome: "Ministério da Saúde", detalhe: "Diretrizes de atenção à saúde sexual e reprodutiva incluem o DIU de cobre como LARC de primeira linha." },
      ],
      faq: [
        { pergunta: "DIU de cobre engorda ou dá efeito hormonal?", resposta: "Não. O cobre atua apenas localmente no útero — não existe hormônio no dispositivo, então não há efeitos como alterações de humor, acne ou alterações de peso associadas a métodos hormonais." },
        { pergunta: "Nunca tive filhos. Posso usar?", resposta: "Sim. O Ministério da Saúde confirma que o DIU está disponível no SUS para mulheres de todas as idades, incluindo adolescentes e pessoas que nunca engravidaram." },
      ],
      relacionados: ["diu-hormonal", "implante", "camisinha-feminina"],
    }
  );
})();
