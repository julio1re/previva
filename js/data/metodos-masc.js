/* Previva — métodos masculinos: camisinha, vasectomia e gel NES/T (em estudo) */
(function () {
  "use strict";

  window.PREVIVA_METODOS.push(
    {
      slug: "camisinha-masculina",
      nome: "Camisinha Masculina (externa)",
      categoria: "masculino",
      imagem: "images/metodos/condom.png",
      cor: "#2F5A57",
      resumo:
        "O único método que protege da gravidez E das ISTs ao mesmo tempo — gratuito no SUS e disponível em toda parte.",
      eficaciaPerfeita: 98,
      eficaciaUsoComum: 87,
      duracaoTexto: "Uso único",
      duracaoMeses: null,
      hormonal: false,
      protegeIST: true,
      usoContinuo: false,
      requisitaReceita: false,
      disponivelSUS: true,
      custoTexto: "Gratuita nas UBS; na farmácia R$ 2–15 por unidade",
      inicioEfeito: "Protege a partir do uso correto em cada relação.",
      comoFunciona:
        "Barreira de látex (ou poliuretano, para alérgicos) que recobre o pênis ereto e retém o sêmen, impedindo contato com o corpo do parceiro(a) — contra gravidez e contra vírus e bactérias transmitidas pelo sexo.",
      comoUsa:
        "Abre a embalagem com os dedos (nunca com os dentes), pinça a ponta para retirar o ar, coloca com o pênis ereto ANTES de qualquer contato e desenrola até a base. Após a ejaculação, segura a borda e retira com o pênis ainda ereto. Um preservativo por relação — nunca reutilizar.",
      efeitosColaterais: [
        "Alergia ao látex em poucas pessoas (existem versões sem látex)",
      ],
      vantagens: [
        "Dupla proteção: gravidez + ISTs (HIV, sífilis, HPV...)",
        "Sem hormônios, sem receita e sem efeitos",
        "Barata e disponível em UBS, farmácias e distribuição pública",
        "Fácil de levar para qualquer lugar",
      ],
      desvantagens: [
        "Eficácia depende do uso correto em TODA relação",
        "Pode romper se mal usado ou vencido",
        "Interrupção mínima no momento da relação",
      ],
      atencoes: [
        "Use também lubrificante à base de água — óleo e vaselina danificam o látex e podem romper a camisinha",
        "Guarde em local fresco (carteira por muito tempo danifica o material)",
        "Rompeu? Converse sobre contracepção de emergência (até 5 dias) e testagem de ISTs",
      ],
      fontes: [
        { nome: "Ministério da Saúde", detalhe: "O SUS distribui milhões de preservativos gratuitamente por ano e recomenda a dupla proteção: método contraceptivo + camisinha." },
        { nome: "CDC — Effectiveness of Family Planning Methods", detalhe: "Preservativo externo: 87% de eficácia em uso comum, 98% em uso perfeito." },
        { nome: "Cochrane (2002), PMID 11869658", detalhe: "O uso em todas as relações reduz em cerca de 80% a transmissão heterossexual do HIV." },
      ],
      faq: [
        { pergunta: "Camisinha reduz a sensibilidade?", resposta: "Modelos ultrafinos e do tamanho correto minimizam a diferença. Muitas pessoas relatam até mais conforto pela segurança que o método traz. O lubrificante também ajuda bastante." },
        { pergunta: "Dois preservativos são mais seguros?", resposta: "Não! O atrito entre dois preservativos aumenta o risco de romper os dois. Use sempre um, do tamanho certo, corretamente colocado." },
      ],
      relacionados: ["camisinha-feminina", "vasectomia", "gel-nest"],
    },
    {
      slug: "vasectomia",
      nome: "Vasectomia",
      categoria: "masculino",
      imagem: "images/metodos/vasectomy.png",
      cor: "#4A6B5C",
      resumo:
        "Cirurgia definitiva e rápida que bloqueia os canais que levam os espermatozoides — decisão permanente.",
      eficaciaPerfeita: 99.9,
      eficaciaUsoComum: 99.85,
      duracaoTexto: "Permanente",
      duracaoMeses: null,
      hormonal: false,
      protegeIST: false,
      usoContinuo: true,
      requisitaReceita: true,
      disponivelSUS: true,
      custoTexto: "Gratuita pelo SUS; na rede privada R$ 3.000–8.000",
      inicioEfeito:
        "Só após exame de sêmen sem espermatozoides: normalmente 3 meses e ~20 ejaculações após a cirurgia. Use camisinha até lá.",
      comoFunciona:
        "Procedimento que corta ou bloqueia os canais deferentes — tubos que levam os espermatozoides dos testículos ao pênis. A produção de espermatozoides continua, mas eles são reabsorvidos pelo corpo. Testosterona, libido, ereção e ejaculação seguem normais (o líquido ejaculado muda apenas de composição).",
      comoUsa:
        "Cirurgia de ~30 minutos com anestesia local; a técnica sem bisturi (incisão mínima) acelera a recuperação. A lei brasileira (Lei 14.443/2022) permite a quem tem 21 anos ou mais, ou pelo menos 2 filhos vivos, com prazo mínimo de 60 dias entre o pedido e a cirurgia. Repouso de poucos dias e retorno às atividades em uma semana.",
      efeitosColaterais: [
        "Dor leve e inchaço nos primeiros dias",
        "Risco cirúrgico raro (hematoma, infecção)",
      ],
      vantagens: [
        "Eficácia altíssima e definitiva",
        "Cirurgia rápida, com anestesia local, sem hospitalização",
        "Mais simples e segura que a laqueadura",
        "Gratuita no SUS",
      ],
      desvantagens: [
        "Reversão possível, mas difícil e cara (não garantida)",
        "Proteção só confirmada após espermograma (~3 meses)",
        "Não protege contra ISTs",
      ],
      atencoes: [
        "Até o espermograma confirmar ausência de espermatozoides, continue usando camisinha",
        "Não protege contra infecções sexualmente transmissíveis",
        "Decisão permanente: converse com o parceiro(a) e o médico antes",
      ],
      fontes: [
        { nome: "Lei 14.443/2022 (vigente desde mar/2023)", detalhe: "Reduziu a idade mínima para esterilização voluntária masculina de 25 para 21 anos, com 60 dias de reflexão." },
        { nome: "Ministério da Saúde — Nota Técnica 34/2023", detalhe: "Diretrizes do SUS para a oferta de vasectomia na atenção primária e especializada." },
        { nome: "CDC — Effectiveness of Family Planning Methods", detalhe: "Vasectomia: 99,85% de eficácia em uso comum — a mais eficaz entre as masculinas." },
      ],
      faq: [
        { pergunta: "Vasectomia afeta a ereção e o prazer?", resposta: "Não. A cirurgia não mexe com hormônios, nervos ou libido. A ejaculação continua — só sem espermatozoides no líquido." },
        { pergunta: "Dá para reverter?", resposta: "Existe cirurgia de reversão, mas é complexa, cara e não garante resultado. Vasectomia deve ser decidida como escolha permanente." },
      ],
      relacionados: ["laqueadura", "camisinha-masculina", "gel-nest"],
    },
    {
      slug: "gel-nest",
      nome: "Gel NES/T (em estudo)",
      categoria: "masculino",
      imagem: "images/metodos/gel.png",
      cor: "#6B3A52",
      resumo:
        "O contraceptivo masculino mais avançado do mundo: gel diário aplicado na pele que já concluiu a fase 2 de testes clínicos.",
      eficaciaPerfeita: null,
      eficaciaUsoComum: null,
      duracaoTexto: "Aplicação diária",
      duracaoMeses: null,
      hormonal: true,
      protegeIST: false,
      usoContinuo: true,
      requisitaReceita: true,
      disponivelSUS: false,
      emEstudo: true,
      custoTexto: "Indisponível — ainda em pesquisa clínica",
      inicioEfeito:
        "Nos estudos, a contagem de espermatozoides cai ao nível contraceptivo em 8–16 semanas de uso diário.",
      comoFunciona:
        "O NES/T combina nestorona (progestagênio que desliga a produção de espermatozoides nos testículos) com testosterona (que mantém os níveis hormonais normais no sangue). É aplicado nos ombros e braços uma vez ao dia e absorvido pela pele.",
      comoUsa:
        "Nos ensaios clínicos, aplica-se o gel uma vez por dia, na pele dos ombros/braços, que deve secar antes de vestir roupa. O acompanhamento médico monitora hormônios e contagem de espermatozoides a cada poucos meses.",
      efeitosColaterais: [
        "Acne leve e alterações de humor relatadas nos estudos",
        "Aumento de peso discreto em parte dos participantes",
        "Perfil geral de segurança considerado bom até agora",
      ],
      vantagens: [
        "Primeiro contraceptivo reversível hormonal para homens em fase avançada",
        "Reversível: espermograma volta ao normal meses após suspender",
        "Aplicação simples e diária, sem agulhas",
        "Distribui a responsabilidade contraceptiva no casal",
      ],
      desvantagens: [
        "Ainda não aprovado: sem previsão de venda no Brasil",
        "Exige disciplina diária",
        "Não protege contra ISTs",
      ],
      atencoes: [
        "Este método NÃO está disponível para compra — existem apenas ensaios clínicos",
        "Em fevereiro de 2026, a Contraline assumiu o desenvolvimento de fase final rumo às agências regulatórias americanas e globais",
        "Não protege contra infecções sexualmente transmissíveis",
      ],
      fontes: [
        { nome: "Contraline / Population Council (fev/2026)", detalhe: "Contraline assume o desenvolvimento de fase final do NES/T rumo à aprovação como primeiro contraceptivo reversível medicamentoso para homens." },
        { nome: "Endocrine Society (ENDO 2024)", detalhe: "Fase 2b concluída: supressão espermática eficaz na maioria dos participantes com perfil de segurança aceitável." },
        { nome: "NICHD / NIH", detalhe: "Estudos patrocinados pelo instituto norte-americano acompanham segurança e aceitabilidade do gel há mais de uma década." },
      ],
      faq: [
        { pergunta: "Quando o gel chega ao Brasil?", resposta: "Ainda não há data: o gel ainda precisa passar pela fase 3. O caminho típico até a aprovação leva vários anos, e depois viria a avaliação da Anvisa." },
        { pergunta: "O gel diminui a libido?", resposta: "A testosterona do gel mantém os níveis hormonais normais — por isso a libido costuma ser preservada, diferente do que aconteceria com progestagênio isolado. É justamente o grande desafio técnico do NES/T." },
      ],
      relacionados: ["camisinha-masculina", "vasectomia", "camisinha-feminina"],
    }
  );
})();
