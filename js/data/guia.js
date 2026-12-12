/* ============================================================
   Previva — dados das páginas-guia (SOS / Gravidez / Acesso)
   ------------------------------------------------------------
   Cada página: id, kicker, titulo (com <em>), lede, agora?,
   secoes[], faq[], fontes[].
   Tipos de seção: cards, timeline, passos, lista, fatos,
   alerta, tabela, ctas.
   ============================================================ */

window.PREVIVA_GUIA = window.PREVIVA_GUIA || {};

window.PREVIVA_GUIA.emergencia = {
  id: "emergencia",
  kicker: "SOS · GUIA DOS 5 DIAS",
  titulo: "Fizemos sem proteção. <em>E agora?</em>",
  lede: "Respire: você tem até 5 dias para prevenir uma gravidez — e quanto mais rápido agir, mais eficaz é. Este guia mostra o que existe, onde é de graça no SUS e o que é mito. Sem julgamento.",
  agora: {
    titulo: "O que fazer agora, em 3 passos",
    itens: [
      { titulo: "Conte as horas", texto: "O prazo máximo da contracepção de emergência é de 120 horas (5 dias) após a relação. Anote quando foi — esse número define suas opções." },
      { titulo: "Escolha a opção mais eficaz que você conseguir HOJE", texto: "DIU de cobre é a mais eficaz de todas e é gratuito no SUS; pergunte na UBS onde colocam mais rápido. A pílula de levonorgestrel funciona melhor nas primeiras 24–72h." },
      { titulo: "Já pense no depois", texto: "Contracepção de emergência não protege a próxima relação. Aproveite a mesma visita à UBS para escolher um método contínuo — de graça." }
    ]
  },
  secoes: [
    {
      tipo: "cards",
      id: "opcoes",
      titulo: "As opções, da mais eficaz para a mais acessível",
      sub: "Todas funcionam APÓS a relação — e nenhuma é abortiva: a pílula atrasa a ovulação e o DIU de cobre impede a fecundação.",
      itens: [
        {
          selo: "MAIS EFICAZ", tom: "verde",
          titulo: "DIU de cobre (T Cu 380A)",
          texto: "Inserido no útero por um profissional de saúde, vale como emergência até 5 dias (120h) após a relação — e continua protegendo por até 10 anos.",
          pontos: [
            "Falha de cerca de 0,1% — a menor entre as opções de emergência",
            "Eficácia NÃO muda com o peso da pessoa",
            "GRÁTIS no SUS — nem toda UBS faz a inserção, mas a equipe deve indicar onde fazer",
            "Depois da emergência, só retirar quando quiser engravidar"
          ],
          nota: "Ato rápido: as agendas de inserção enchem — ligue na UBS hoje e diga que é contracepção de emergência."
        },
        {
          selo: "O CONHECIDO", tom: "acento",
          titulo: "Levonorgestrel — a “pílula”",
          texto: "Dose única de 1,5 mg (ou 2 comprimidos de 0,75 mg com 12h entre eles). Quanto mais cedo tomar, mais eficaz é: ideal nas primeiras 24–72h, pode até 120h.",
          pontos: [
            "GRÁTIS no SUS, sem receita: UBS, UPA ou pronto-socorro",
            "Na farmácia: Diad, Pozato Uni, Pilem, Postinor Uno, Neodia, entre outros",
            "Funciona atrasando a ovulação — por isso é urgente",
            "Pode funcionar menos em quem tem obesidade (IMC de 30 ou mais) — aí prefira o DIU de cobre, se conseguir"
          ],
          nota: "Não protege a PRÓXIMA relação: se transar de novo sem proteção, precisa agir outra vez."
        },
        {
          selo: "SÓ SE NÃO HOUVER OUTRA COISA", tom: "mostarda",
          titulo: "Método de Yuzpe (pílulas comuns combinadas)",
          texto: "Último recurso, quando nem o DIU nem a pílula de emergência estiverem ao alcance: toma-se pílula combinada com levonorgestrel em dose especial.",
          pontos: [
            "Com a pílula de 30 µg de etinilestradiol + 150 µg de levonorgestrel: 4 comprimidos e, 12 horas depois, mais 4 (8 no total)",
            "Menos eficaz e provoca mais náusea e vômito",
            "Confirme com a equipe da UBS qual caixa de pílula usar — as doses variam"
          ]
        }
      ]
    },
    {
      tipo: "lista",
      id: "onde",
      titulo: "Onde conseguir de graça, agora",
      sub: "Você não precisa de receita, de consulta marcada nem de pagar nada:",
      itens: [
        "UBS (posto de saúde) — no horário comercial; qualquer pessoa pode procurar, mesmo sem ter sido atendida lá antes",
        "UPA ou pronto-socorro — funcionam 24h e fornecem contracepção de emergência",
        "Farmácia da própria UBS — a retirada da pílula é direta, sem consulta e sem receita",
        "Centros de referência em saúde da mulher — nos municípios que têm",
        "O Cartão SUS ajuda a agilizar, mas sua ausência não pode impedir o atendimento"
      ]
    },
    {
      tipo: "fatos",
      id: "mitos",
      titulo: "Mitos e verdades, sem rodeio",
      itens: [
        { titulo: "“É abortivo?”", texto: "Não. Nenhuma das opções interrompe uma gravidez já estabelecida — a pílula atrasa a ovulação e o DIU de cobre impede a fecundação. O próprio Ministério da Saúde trata contracepção de emergência como anticoncepção, não como aborto." },
        { titulo: "“Preciso esperar o dia seguinte”", texto: "Não — e o nome “pílula do dia seguinte” atrapalha. Pode e deve ser usado no mesmo dia: a eficácia cai a cada hora que passa." },
        { titulo: "“Só pode uma vez na vida”", texto: "Não existe limite de vezes. O problema é outro: usar toda hora indica que falta um método contínuo — e há opções de 3 a 10 anos de graça no SUS." },
        { titulo: "“Vomitei e agora?”", texto: "Vomitou em até 3 horas depois de tomar a pílula? Repita a dose. Passou desse tempo, o medicamento já foi absorvido." },
        { titulo: "“Quanto mais peso, menos funciona”", texto: "Com o levonorgestrel, pode acontecer em quem tem obesidade (IMC de 30 ou mais), mas isso não é motivo para deixar de tomar. O DIU de cobre mantém a mesma eficácia em qualquer peso." },
        { titulo: "“Vai me impedir de ter filhos depois”", texto: "Não. A fertilidade volta ao normal no ciclo seguinte, seja pílula ou DIU retirado. Muita gente engravida logo no primeiro mês depois de parar." }
      ]
    },
    {
      tipo: "alerta",
      id: "ist-violencia",
      titulo: "Sem camisinha também é risco de infecção — e você tem direitos",
      texto: "A relação sem proteção expõe a HIV, sífilis, hepatite B, gonorreia e clamídia. Muitas não dão sintoma nenhum no começo: se houve risco, procure a UBS para testar — os testes são de graça. E se houve violência sexual, o atendimento é imediato, sigiloso e gratuito:",
      itens: [
        "PEP (profilaxia pós-exposição ao HIV): comprimidos de 28 dias que evitam a infecção — precisam começar em até 72h, quanto antes melhor",
        "Contracepção de emergência e profilaxia de outras ISTs no mesmo atendimento",
        "Apoio psicológico e encaminhamento — você não precisa denunciar para ser atendida(o)",
        "Denuncie: 190 (polícia) · Ligue 180 (violência contra a mulher) · Disque 100 (direitos humanos)"
      ]
    },
    {
      tipo: "timeline",
      id: "depois",
      titulo: "O que acontece depois de agir",
      itens: [
        { quando: "0–5 dias", titulo: "Agir", texto: "DIU ou pílula dentro do prazo. Menstruação irregular nos dias seguintes é comum e esperada." },
        { quando: "~3 semanas", titulo: "Testar", texto: "Se a menstruação não veio até 3 semanas depois da pílula (ou para ter certeza), faça o teste de gravidez — de graça na UBS.", marca: "Importante" },
        { quando: "Se der positivo", titulo: "Seguir com informação", texto: "O guia “Primeiros dias de gravidez” explica o que está acontecendo no corpo e quais caminhos existem." },
        { quando: "Se der negativo", titulo: "Virar a página com método contínuo", texto: "Implante (3 anos) e DIU de cobre (10 anos) são LARC: proteção longa que evita essa correria — e os dois são gratuitos no SUS." }
      ]
    },
    {
      tipo: "ctas",
      id: "ctas",
      titulo: "Continue por aqui",
      itens: [
        { label: "Ver o implante (3 anos de proteção)", destino: "implante", metodo: true },
        { label: "Ver o DIU de cobre", destino: "diu-cobre", metodo: true },
        { label: "O que acontece nos primeiros dias de gravidez", destino: "gravidez" },
        { label: "Como pegar tudo isso de graça (Acesso & SUS)", destino: "acesso" }
      ]
    }
  ],
  faq: [
    { p: "Tomei a pílula e tivemos relação sem proteção de novo. Preciso tomar outra vez?", r: "Sim. A pílula age sobre a ovulação que vem aí — não protege relações posteriores. O DIU de cobre, esse sim, segue protegendo de lá para frente." },
    { p: "Posso tomar no mesmo dia da relação?", r: "Pode — e deve. Quanto mais cedo, mais eficaz. O nome “do dia seguinte” é do tempo em que a informação demorava a circular." },
    { p: "Estou amamentando. O que posso usar como emergência?", r: "O levonorgestrel é considerado aceitável durante a lactação e o DIU de cobre também — ele nem passa pelo leite, é dispositivo local. Confirme com a equipe de saúde." },
    { p: "Já faz 4 dias. Perdi o prazo?", r: "Ainda não: até 120 horas (5 dias) o DIU de cobre segue como opção, e é a mais eficaz. A pílula ainda pode ajudar, com eficácia menor. Vá hoje a uma UBS ou UPA." },
    { p: "Quantas vezes posso tomar a pílula?", r: "Não há limite médico de uso, mas a emergência não substitui um método de rotina. Se está acontecendo toda vez, vá à UBS e peça para escolher um método contínuo — sem custo." },
    { p: "A pílula mexe no ciclo?", r: "Pode adiantar ou atrasar a menstruação alguns dias, ou vir um sangramento fora de hora. Se ela não vier em até 3 semanas depois da pílula, faça o teste." }
  ],
  fontes: [
    "Ministério da Saúde — Orientação Técnica: Contracepção de Emergência (2025)",
    "Sociedade Brasileira de Reprodução Humana — Anticoncepção de Emergência (2024)",
    "FEBRASGO — Contracepção de Emergência",
    "OMS — Lista de medicamentos essenciais para saúde reprodutiva",
    "gov.br/saúde — DIU de cobre como contracepção de emergência"
  ]
};

window.PREVIVA_GUIA.gravidez = {
  id: "gravidez",
  kicker: "CORPO · AS PRIMEIRAS SEMANAS",
  titulo: "O que acontece no corpo nos <em>primeiros dias</em> de gravidez",
  lede: "Antes de qualquer teste dar positivo, o corpo já está em movimento. Esta é a linha do tempo honesta do dia 0 ao dia 21 — e o que fazer em cada momento, do teste de farmácia ao pré-natal do SUS.",
  agora: {
    titulo: "Se você está aqui por causa de uma relação de risco",
    itens: [
      { titulo: "Ainda dá tempo de prevenir", texto: "Se passaram até 5 dias, o guia de emergência tem as opções — o DIU de cobre e a pílula de levonorgestrel evitam que a gravidez comece." },
      { titulo: "Passou do prazo? Espere 3 semanas e teste", texto: "O teste de gravidez começa a dar positivo por volta de 2 semanas depois da concepção. Na UBS é de graça." },
      { titulo: "Sintomas antes do teste não confirmam nada", texto: "Ansiedade produz sinais parecidos com os da gravidez. Só o teste — de urina ou de sangue — responde." }
    ]
  },
  secoes: [
    {
      tipo: "timeline",
      id: "linha-do-tempo",
      titulo: "Dia a dia, da fecundação ao teste positivo",
      sub: "A contagem médica começa no 1º dia da última menstruação — a concepção acontece cerca de 2 semanas depois. O “1º mês de gravidez” já inclui a menstruação que não veio.",
      itens: [
        { quando: "Dia 0", titulo: "O encontro", texto: "O óvulo é liberado pelo ovário e sobrevive 12–24h. Os espermatozoides, porém, sobrevivem até 5 dias no corpo — por isso a relação de risco pode ter sido DIAS antes da ovulação." },
        { quando: "Dias 1–4", titulo: "Viagem pela trompa", texto: "A célula fecundada se divide (2, 4, 8…) enquanto desce a trompa rumo ao útero. Nada muda por fora: o corpo nem sabe ainda." },
        { quando: "Dias 4–5", titulo: "Chegada ao útero", texto: "Agora é uma bola de células (blastocisto) flutuando no útero, se preparando para se instalar." },
        { quando: "Dias 6–12", titulo: "Nidação", texto: "O embrião se fixa na parede do útero. Algumas pessoas notam um sangramento leve e rosado nesse período e confundem com menstruação.", marca: "O momento-chave" },
        { quando: "Dia 7+", titulo: "Entra o hCG", texto: "Depois de implantar, o corpo começa a produzir o hormônio da gravidez, que dobra a cada ~48h. É dele que os testes precisam para dar positivo." },
        { quando: "Dias 12–14", titulo: "O teste responde", texto: "Perto do 1º dia de atraso, o teste de urina já detecta o hCG. O exame de sangue (beta-hCG) responde um pouco antes e com mais precisão." },
        { quando: "Semanas 4–6", titulo: "Primeiros sintomas", texto: "Náusea, sono e mamas sensíveis costumam começar aqui — contando da última menstruação. Muita gente ainda não sente nada até as 8 semanas." }
      ]
    },
    {
      tipo: "cards",
      id: "sinais",
      titulo: "Os sinais mais comuns (e o que eles não dizem)",
      sub: "Nenhum sinal confirma gravidez — e a ausência deles também não descarta. Só o teste responde.",
      itens: [
        { titulo: "Menstruação atrasada", texto: "O sinal mais relevante. Se o ciclo costuma ser regular e atrasou, teste.", pontos: ["O atraso é o que dispara a investigação", "Sangramento leve na nidação pode enganar"], tom: "acento" },
        { titulo: "Mamas mudando", texto: "Sensíveis, inchadas, pesadas; os mamilos podem ficar mais escuros e arrepiados.", pontos: ["Começa cedo, às vezes na 1ª semana de atraso"] },
        { titulo: "Cansaço fora do normal", texto: "A progesterona dispara e arrasta um sono que não passa — mesmo dormindo bem.", pontos: ["Um dos primeiros sintomas, antes do teste dar positivo"] },
        { titulo: "Náusea e enjoos", texto: "O famoso enjoo da manhã (que ataca a qualquer hora) aparece entre 4 e 6 semanas.", pontos: ["Melhora em geral no 2º trimestre", "Existem remédios seguros — pergunte na UBS"] },
        { titulo: "Vontade de urinar mais", texto: "O rim filtra mais e o útero cresce pressionando a bexiga desde cedo.", pontos: ["Piora à noite"] },
        { titulo: "Humor e cheiros", texto: "Alterações de humor, aversão a odores e gostos que mudam de um dia para o outro.", pontos: ["A progesterona e o hCG explicam boa parte"] }
      ]
    },
    {
      tipo: "passos",
      id: "confirmar",
      titulo: "Como confirmar, do mais fácil ao mais preciso",
      itens: [
        { titulo: "Teste de farmácia (urina)", texto: "A partir do 1º dia de atraso é bem confiável. Faz-se em casa, em minutos. Se der negativo e a menstruação não vier, repita em 7 dias." },
        { titulo: "Teste na UBS — de graça", texto: "O SUS faz teste de gravidez de urina ou sangue sem custo, sem precisar de consulta marcada. Leve o Cartão SUS (ou tire na hora)." },
        { titulo: "Beta-hCG no sangue", texto: "O exame laboratorial detecta quantidades menores de hCG: responde mais cedo e diz o valor, que a equipe usa para datar a gravidez." },
        { titulo: "Confirmou? Agora é pré-natal", texto: "Com o teste positivo, o próximo passo é agendar a 1ª consulta de pré-natal — idealmente antes das 12 semanas. É de graça." }
      ]
    },
    {
      tipo: "cards",
      id: "positivo",
      titulo: "Deu positivo. Quais são os caminhos?",
      sub: "Você tem direito a informação completa e a decidir sem pressão. Estes são os três caminhos previstos no Brasil:",
      itens: [
        {
          selo: "CAMINHO 1", tom: "verde",
          titulo: "Seguir com a gravidez — pré-natal no SUS",
          texto: "O pré-natal é gratuito e começa na UBS do seu bairro, mesmo que você nunca tenha ido lá.",
          pontos: [
            "1ª consulta idealmente até as 12 semanas — mas comece quando for, nunca é tarde",
            "Exames incluídos: HIV, sífilis, urina, glicemia, tipagem de sangue",
            "Ácido fólico e sulfato ferroso gratuitos na farmácia da UBS",
            "Grupo de gestantes e acompanhamento até o parto"
          ]
        },
        {
          selo: "CAMINHO 2", tom: "tinta",
          titulo: "Não seguir — as duas possibilidades legais",
          texto: "Se a decisão é não continuar, no Brasil existem dois caminhos legais, ambos gratuitos e com direito a sigilo:",
          pontos: [
            "Adoção legal: a entrega voluntária à adoção acontece na Vara da Infância, é gratuita, sigilosa e prevista no ECA (Lei 13.509/2017) — nenhum tribunal “cobre” a mãe que escolhe essa via",
            "Interrupção legal: prevista em lei em três situações — gravidez resultante de estupro, risco de vida da gestante e feto com anencefalia (ADPF 54/STF) — e o SUS oferece esse atendimento",
            "Em ambos os casos: procure qualquer serviço de saúde e peça informação — você tem o direito de saber"
          ]
        },
        {
          selo: "APOIO", tom: "mostarda",
          titulo: "Não decidir sozinha(o)",
          texto: "Decisão de gravidez é difícil para qualquer um — e existem serviços para conversar sem julgamento:",
          pontos: [
            "UBS: atendimento sigiloso, inclusive para adolescentes, sem precisar avisar a família",
            "CVV: 188 — apoio emocional 24h, gratuito e anônimo",
            "Se houve violência: Ligue 180 e atendimento integral do SUS (Lei 12.845/2013)"
          ]
        }
      ]
    },
    {
      tipo: "lista",
      id: "direitos",
      titulo: "Direitos que muita gente não conhece",
      itens: [
        "Gestante contratada tem estabilidade no emprego da confirmação até 5 meses após o parto (ADCT da Constituição)",
        "Consultas de pré-natal e exames são faltas abonadas: no mínimo 6 consultas (CLT art. 392, § 4º, II)",
        "O atendimento é sigiloso — a UBS não pode contar à família, e adolescentes têm direito ao mesmo sigilo",
        "Qualquer método contraceptivo solicitado deve ser entregue pelo SUS em até 30 dias (Lei 14.443/2022)",
        "Acompanhante no parto: é seu direito (Lei 11.108/2005) — escolha alguém de confiança"
      ]
    },
    {
      tipo: "alerta",
      id: "evitar",
      titulo: "O que evitar desde já (se estiver tentando ou esperando um teste)",
      texto: "Nas primeiras semanas o embrião se forma a todo vapor — algumas coisas atrapalham mais cedo do que se imagina:",
      itens: [
        "Álcool: nenhuma quantidade é considerada segura na gestação",
        "Cigarro e vape: reduzem o oxigênio que chega ao embrião e aumentam o risco de aborto",
        "Automedicação: mostre à equipe TODOS os remédios e chás que você usa — alguns antibióticos e anti-inflamatórios não são indicados",
        "Vitamina A em excesso e suplementos sem orientação"
      ]
    },
    {
      tipo: "ctas",
      id: "ctas",
      titulo: "Continue por aqui",
      itens: [
        { label: "Guia de emergência (até 5 dias após a relação)", destino: "emergencia" },
        { label: "Como pegar teste e pré-natal de graça (Acesso & SUS)", destino: "acesso" },
        { label: "Escolher um método para a próxima vez", destino: "inicio" }
      ]
    }
  ],
  faq: [
    { p: "“Menstruei” — ainda posso estar grávida?", r: "É possível: o sangramento de nidação (dias 6–12) pode ser confundido com menstruação, e algumas pessoas têm sangramentos no início da gestação. Se houve relação de risco, o teste responde." },
    { p: "Tomei a pílula de emergência e mesmo assim engravidei. Faz mal ao bebê?", r: "Não há evidência de dano: o levonorgestrel não é associado a malformações nem interfere na gestação em andamento. Comece o pré-natal normalmente." },
    { p: "O teste deu negativo e a menstruação não veio. E agora?", r: "Repita o teste em 7 dias — o hCG pode ainda estar baixo. Se continuar negativo e o atraso persistir, vá à UBS: atraso tem outras causas comuns (estresse, mudança de rotina, alteração hormonal)." },
    { p: "Estou grávida e uso DIU. É perigoso?", r: "Procure a UBS assim que confirmar: com DIU no lugar há mais risco de gravidez ectópica (fora do útero). Dor forte de um lado, tontura ou sangramento com DIU são urgência." },
    { p: "O enjoo vai embora quando?", r: "Na maioria dos casos melhora entre 12 e 14 semanas. Enquanto isso, a UBS pode prescrever remédios seguros para gestação — enjoo forte demais (não consegue comer nem beber) precisa de avaliação." },
    { p: "Em quantas semanas descubro se está tudo bem?", r: "O pré-natal do SUS inclui ultrassom (em geral entre 8 e 12 semanas conforme a organização de cada município). Por isso começar cedo ajuda: datar a gravidez cedo organiza todo o resto." }
  ],
  fontes: [
    "Ministério da Saúde — Cadernos de Atenção Básica: Pré-natal de Baixo Risco",
    "OMS e CDC — fisiologia da concepção e detecção do hCG",
    "ECA (Lei 8.069/90) e Lei 13.509/2017 — entrega voluntária à adoção",
    "STF — ADPF 54 (interrupção legal por anencefalia)",
    "ADCT art. 10 e CLT art. 392 — estabilidade e consultas abonadas"
  ]
};

window.PREVIVA_GUIA.acesso = {
  id: "acesso",
  kicker: "BRASIL · ONDE CONSEGUIR",
  titulo: "Como conseguir cada método no Brasil — <em>do SUS de graça à farmácia</em>",
  lede: "Dos 24 métodos deste guia, 13 estão disponíveis de graça no SUS. A Farmácia Popular entrega anticoncepcionais sem custo, com receita, e as farmácias privadas têm o resto. Veja aqui o que custa, onde pedir, o que a lei garante e o que fazer quando a UBS dificulta.",
  secoes: [
    {
      tipo: "cards",
      id: "sus-gratis",
      titulo: "O SUS fornece de graça",
      sub: "Está no Ministério da Saúde: a lista oficial de métodos distribuídos gratuitamente em toda a rede pública.",
      itens: [
        {
          selo: "LARC · 3 ANOS", tom: "verde",
          titulo: "Implante de etonogestrel (Implanon NXT)",
          texto: "O palito no braço que protege por 3 anos com eficácia superior a 99,9% — novo no SUS desde o fim de 2025, com meta de 1,8 milhão de dispositivos até 2026.",
          pontos: [
            "Na rede particular pode chegar a cerca de R$ 4.000 — no SUS, zero",
            "A fertilidade volta rápido depois de retirado",
            "Pergunte pelo “implante subdérmico” na UBS"
          ]
        },
        {
          selo: "LARC · 10 ANOS", tom: "verde",
          titulo: "DIU de cobre (T Cu 380A)",
          texto: "Protege por até 10 anos, sem hormônio, e serve também como contracepção de emergência (até 5 dias após a relação).",
          pontos: [
            "Peça na UBS: se ela não fizer a inserção, deve encaminhar",
            "Inserção e retirada inclusas — de graça",
            "Eficácia não muda com o peso"
          ]
        },
        {
          selo: "LARC · 5 ANOS", tom: "verde",
          titulo: "DIU hormonal (levonorgestrel 52 mg)",
          texto: "Protege por até 5 anos e costuma diminuir o fluxo e a cólica. Está na lista de métodos do Ministério da Saúde.",
          pontos: ["A oferta ainda varia entre municípios: confirme na UBS", "Na rede particular, custa R$ 900–2.500 com a inserção"]
        },
        {
          selo: "USO DIÁRIO",
          titulo: "Pílulas: combinada e minipílula",
          texto: "O SUS distribui a pílula combinada (levonorgestrel + etinilestradiol) e a de progestagênio só (minipílula — a indicada na amamentação).",
          pontos: ["Retirada mensal na farmácia da UBS", "Sem custo, com reposição periódica"]
        },
        {
          selo: "MENSAL/TRIMESTRAL",
          titulo: "Injetáveis",
          texto: "Injetável mensal (noretisterona + estradiol) e trimestral (medroxiprogesterona), aplicados na UBS.",
          pontos: ["O trimestral protege por 3 meses", "Ideal para quem esquece a pílula"]
        },
        {
          selo: "BARREIRA · IST",
          titulo: "Preservativos externo e interno",
          texto: "Os únicos métodos que também protegem de ISTs — e o SUS distribui os dois de graça, sem consulta.",
          pontos: ["Retirada direta na farmácia da UBS", "Quantidade definida por município — pode voltar quando acabar"]
        },
        {
          selo: "BARREIRA",
          titulo: "Diafragma",
          texto: "Barreira de silicone reutilizável, sem hormônio. Está na lista oficial, em tamanhos de 60 a 85 mm.",
          pontos: ["Um profissional mede o tamanho certo", "A oferta varia: confirme na sua UBS"]
        },
        {
          selo: "EMERGÊNCIA",
          titulo: "Pílula de emergência (levonorgestrel)",
          texto: "Sem receita e sem consulta na atenção básica. Muita gente compra na farmácia sem saber que o SUS fornece.",
          pontos: ["Grátis, sem limite de vezes", "Veja o guia de emergência para como usar"]
        },
        {
          selo: "DEFINITIVO",
          titulo: "Laqueadura e vasectomia",
          texto: "Cirurgias definitivas — para quem tem 21 anos ou mais, ou pelo menos 2 filhos vivos, com 60 dias entre o pedido e a cirurgia e aconselhamento.",
          pontos: [
            "NÃO precisa de consentimento do cônjuge (Lei 14.443/2022)",
            "Laqueadura pode acontecer no próprio parto, se pedida 60 dias antes",
            "O pedido começa na UBS, que encaminha para o serviço que opera"
          ]
        }
      ]
    },
    {
      tipo: "lista",
      id: "farmacia-popular",
      titulo: "Farmácia Popular: anticoncepcionais sem pagar nada",
      sub: "O programa funciona em farmácias privadas credenciadas, e os anticoncepcionais da lista são gratuitos. É preciso ter receita:",
      itens: [
        "Etinilestradiol + levonorgestrel (pílula combinada)",
        "Noretisterona (pílula)",
        "Acetato de medroxiprogesterona (injetável trimestral)",
        "Como acessar: procure uma farmácia com o selo “Aqui tem Farmácia Popular” e leve documento com foto, CPF e receita dentro da validade",
        "A receita pode ser do SUS ou de consulta particular"
      ]
    },
    {
      tipo: "tabela",
      id: "farmacia-particular",
      titulo: "Na farmácia particular: o que pede receita e o que custa",
      sub: "Valores aproximados do mercado brasileiro (2025–2026) — variam por região, marca e farmácia. O genérico é sempre a opção mais barata.",
      colunas: ["Produto", "Receita?", "Faixa de preço", "Vale saber"],
      linhas: [
        ["Pílula combinada (mono ou multifásica)", "Sim — tarja vermelha", "R$ 10–80/mês", "Pílulas com estradiol (Qlaira, Stezza) costumam custar mais"],
        ["Minipílula (progestagênio só)", "Sim", "R$ 20–60/mês", "A escolhida na amamentação"],
        ["Injetável mensal", "Sim", "R$ 20–70/mês", "Aplicação na UBS pode ser gratuita se você levar a receita"],
        ["Injetável trimestral", "Sim", "R$ 15–50/dose", "3 meses de proteção por aplicação"],
        ["Pílula de emergência", "Na prática, vende sem receita", "R$ 8–45", "Grátis e sem receita no SUS — sempre a primeira opção"],
        ["Implante etonogestrel", "Procedimento com médico", "Até cerca de R$ 4.000", "Grátis no SUS desde 2025"],
        ["DIU de cobre", "Procedimento com médico", "R$ 500–1.500", "Inclui inserção; no SUS é de graça inclusive a inserção"],
        ["Preservativos", "Não precisa", "R$ 2–15/unidade", "Grátis na UBS, sem consulta"]
      ],
      nota: "Preços são referência para planejar — não substituem cotação. Se o preço impedir o uso, volte ao SUS: quase tudo nesta tabela existe lá de graça."
    },
    {
      tipo: "passos",
      id: "como-pedir",
      titulo: "Como pedir no SUS, passo a passo",
      itens: [
        { titulo: "Vá à UBS do seu bairro", texto: "Leve Cartão SUS e documento — se não tiver Cartão SUS, emitem na hora. Você não precisa ser “paciente antigo” da unidade." },
        { titulo: "Peça consulta para “planejamento reprodutivo”", texto: "Clínico geral, médico de família ou equipe de enfermagem já prescrevem contracepção — não é preciso esperar um ginecologista." },
        { titulo: "Diga o que você quer", texto: "Na consulta, a equipe deve apresentar TODOS os métodos e entregar o escolhido em até 30 dias (é lei — Lei 14.443/2022). Pergunte pelo implante e pelo DIU: são os mais eficazes e muita gente não sabe que existem no SUS." },
        { titulo: "Implante e DIU: agendar o procedimento", texto: "A avaliação acontece na própria consulta e a inserção é agendada — alguns serviços fazem no mesmo dia. Se você quer um método definitivo, pergunte pela laqueadura ou vasectomia." },
        { titulo: "Preservativos e pílula de emergência: retirada direta", texto: "Os dois saem da farmácia da UBS sem consulta e sem receita. Em qualquer hora de plantão, UPA e pronto-socorro também fornecem a emergência." }
      ]
    },
    {
      tipo: "alerta",
      id: "se-dificultar",
      titulo: "Se a UBS dificultar, você tem caminhos",
      texto: "Contracepção no SUS não é favor — é direito garantido por lei (Lei 9.263/96 e Lei 14.443/2022). Se negarem, atrasarem ou exigirem algo que não é regra:",
      itens: [
        "Peça a recusa por escrito (ou registre nome, data e hora do atendimento)",
        "Procure a Secretaria Municipal de Saúde ou ligue na Ouvidoria do SUS: 136",
        "Com receita, use a Farmácia Popular como alternativa para pílulas e injeção trimestral",
        "Em emergência, vá à UPA ou pronto-socorro — eles são obrigados a fornecer a contracepção de emergência"
      ]
    },
    {
      tipo: "fatos",
      id: "numeros",
      titulo: "Números que valem saber de cor",
      itens: [
        { titulo: "30 dias", texto: "Prazo máximo por lei para o SUS entregar qualquer método contraceptivo solicitado." },
        { titulo: "R$ 0", texto: "Custo de implante, DIU, pílulas, injetáveis, preservativos e cirurgias definitivas no SUS." },
        { titulo: "21 anos", texto: "Idade mínima para esterilização voluntária (ou 2 filhos vivos, em qualquer idade)." },
        { titulo: "13 de 24", texto: "Métodos deste guia disponíveis de graça no SUS." }
      ]
    },
    {
      tipo: "ctas",
      id: "ctas",
      titulo: "Continue por aqui",
      itens: [
        { label: "Guia de emergência — fizemos sem proteção", destino: "emergencia" },
        { label: "Primeiros dias de gravidez", destino: "gravidez" },
        { label: "Ficha do implante (novo no SUS)", destino: "implante", metodo: true },
        { label: "Ficha do DIU de cobre", destino: "diu-cobre", metodo: true }
      ]
    }
  ],
  faq: [
    { p: "Preciso de ginecologista para conseguir a pílula no SUS?", r: "Não. Médico de família, clínico geral e equipe de enfermagem da UBS prescrevem contracepção. Se a unidade disser que “só o ginecologista pode”, isso é fila de espera — você pode pedir avaliação em outra unidade ou registrar reclamação na Ouvidoria (136)." },
    { p: "Não tenho Cartão SUS. Fico sem?", r: "Não. O Cartão SUS é emitido na hora na própria UBS com um documento com foto. O atendimento não pode ser negado por falta dele." },
    { p: "O implante vale mesmo a pena?", r: "É o método reversível mais eficaz (falha de cerca de 0,1% ao ano), protege por 3 anos e o efeito mais comum é mudança no padrão de sangramento (para muita gente, menstruação diminui ou some). Como é grátis no SUS, a decisão é só sua." },
    { p: "Farmácia Popular é só para quem tem pouco dinheiro?", r: "Não — o programa é para toda a população. Os anticoncepcionais da lista são gratuitos e não há teste de renda: leve documento com foto, CPF e receita válida." },
    { p: "A UBS tem limite de camisinhas por mês?", r: "Varia por município, mas existem quantidades definidas por atendimento — e a retirada é contínua: você pode voltar quando acabar. Se negarem, ouvidoria 136." },
    { p: "Posso escolher trocar de método quando quiser?", r: "Sim, e não precisa “dar uma chance” a um método que está te fazendo mal. Volte à UBS e diga o que está sentindo — a troca faz parte do planejamento reprodutivo." }
  ],
  fontes: [
    "Ministério da Saúde — Orientação Técnica de Contracepção e RENAME",
    "Conitec/MS — incorporação do implante de etonogestrel ao SUS (2025)",
    "Ministério da Saúde — Farmácia Popular: elenco de medicamentos (2026)",
    "Anvisa — classificação de venda (tarja) e medicamentos isentos de prescrição",
    "Lei 9.263/96 e Lei 14.443/2022 — planejamento familiar e esterilização",
    "SBRH (2024) — acesso à anticoncepção de emergência no SUS"
  ]
};
