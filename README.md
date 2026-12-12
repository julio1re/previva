# Previva — guia independente de contracepção

Site estático, multiarquivo, 100% offline: **descompacte e dê dois cliques em `index.html`**.
Sem servidor, sem banco de dados, sem build, sem cookies e sem rastreamento.

## O que tem dentro

| Página | Conteúdo |
|---|---|
| `index.html` | Registro dos 24 métodos com filtros, do mais ao menos eficaz, faixa SOS, tabela de eficácia real (uso perfeito × uso comum) e destaques da pesquisa |
| `emergencia.html` | **“Fizemos sem proteção. E agora?”** — guia dos 5 dias: DIU de cobre e levonorgestrel, onde pegar de graça no SUS sem receita, mitos, IST/PEP e o que fazer depois |
| `gravidez.html` | **Primeiros dias de gravidez** — linha do tempo do dia 0 ao 21 (fecundação, nidação, hCG), sinais, como confirmar, os 3 caminhos legais e direitos |
| `acesso.html` | **Acesso & SUS** — os 13 métodos do guia gratuitos no SUS (incl. implante desde 2025), Farmácia Popular, tabela de preços de farmácia, passo a passo na UBS e o que fazer se dificultarem |
| `metodo.html?metodo=slug` | Ficha completa de cada método: eficácia, custo, SUS, como funciona/usa, efeitos, FAQ, fontes, estudos vinculados e relacionados |
| `estudos.html` | Base de 64 estudos (2002–2026), cada um com PMID e link direto para o PubMed, com busca (sem acento, multi-termo AND) e filtros por ano, revista, tipo e método |
| `remedios.html` | 20 contraceptivos registrados no Brasil, incluindo as combinadas multifásicas de 2, 3 e 4 fases |
| `comparar.html` | Comparador lado a lado de até 4 métodos |
| `assistente.html` | 5 perguntas → 3 métodos sugeridos, por afinidade com as respostas |

## Estrutura

```
previva-site/
├── index.html · emergencia.html · gravidez.html · acesso.html · metodo.html · estudos.html · remedios.html · comparar.html · assistente.html
├── css/
│   ├── main.css      ← sistema de design (papel + tinta, serifada, filetes) + faixa SOS
│   ├── motion.css    ← movimento próprio (revelação em cascata, trilha de leitura)
│   └── guia.css      ← folha das páginas-guia (linha do tempo, alertas, tabela de preços)
├── js/
│   ├── app.js        ← utilidades + topo/rodapé compartilhados + efeitos
│   ├── data/
│   │   ├── core.js             ← núcleo do registro + filtros (leia o comentário)
│   │   ├── metodos-fem-1..5.js ← 21 métodos femininos
│   │   ├── metodos-masc.js     ← 3 métodos masculinos
│   │   ├── medicamentos.js     ← 20 produtos (registro conferido na Anvisa em dez/2026)
│   │   ├── estudos-a.js, estudos-b.js ← 64 estudos, com PMID
│   │   └── guia.js             ← conteúdo das 3 páginas-guia (SOS/Gravidez/Acesso)
│   └── pages/        ← um script por página (guia.js renderiza as 3)
└── images/metodos/   ← 24 imagens reais (Wikimedia Commons) + CREDITOS.md com licenças
```

**Imagens:** todas as fotos/ilustrações dos métodos vêm do Wikimedia Commons
(recolhidas em 21/10/2026) — a licença e o autor de cada uma estão em
`images/CREDITOS.md` (mantido no pacote para cumprir a atribuição das CC BY/CC BY-SA).

## Como editar os dados

Tudo que aparece no site vem de `js/data/`. Para **adicionar um método**:
1. Copie um bloco de qualquer `metodos-*.js` e edite os campos (o schema está comentado no topo de `core.js`);
2. Coloque a imagem em `images/metodos/` e aponte `imagem: "images/metodos/…"` (caminho relativo, sem barra inicial);
3. Adicione o slug em `PREVIVA_ORDEM` (core.js): a home ordena pela eficácia em uso comum, e essa lista desempata;
4. Cite o slug em `relacionados` de outros métodos, se fizer sentido.

Para **adicionar um estudo**: só com PMID. Abra o artigo no PubMed, confira título, ano e revista, e escreva a síntese a partir do que está lá.

Para **editar os guias** (SOS/Gravidez/Acesso): o conteúdo inteiro está em `js/data/guia.js`, organizado por seções tipadas (`cards`, `timeline`, `passos`, `lista`, `fatos`, `alerta`, `tabela`, `ctas`) — o renderizador (`js/pages/guia.js`) monta a página a partir do `data-guia` no `<body>`.

**Regras de ouro:** mudar o `slug` de um método quebra as ligações de `medicamentos.js` e `estudos.js` (ambos referenciam por slug). Imagens sempre com caminho relativo — é isso que garante funcionar em `file://`.

## Créditos das fontes de informação

Ministério da Saúde (Orientação Técnica de Contracepção de Emergência 2025, RENAME, pré-natal), Conitec (implante no SUS, 2025), Farmácia Popular (elenco 2026), SBRH (2024), FEBRASGO, CDC (Effectiveness of Family Planning Methods / U.S. MEC 2024), OMS,
Lei 9.263/96, Lei 14.443/2022, Lei 13.509/2017, ADPF 54/STF, Programa Saúde da Mulher (lista de métodos, jun/2026), Contraceptive Technology (21ª ed.), Anvisa (dados abertos) e os 64 estudos listados na base (PMID em cada item).
Conteúdo educativo — não substitui consulta com profissional de saúde.
