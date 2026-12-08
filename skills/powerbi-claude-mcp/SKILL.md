---
name: powerbi-claude-mcp
description: "Conecte o Claude ao Power BI Desktop via MCP e deixe a IA atuar no modelo — criar medidas DAX (SUM, AVERAGE, CALCULATE, mesmo período do ano anterior) e visuais por linguagem natural, com você só no refinamento. Use quando precisar construir ou ajustar dashboards sem escrever medida na mão. Triggers on \"Power BI com Claude\", \"Claude no Power BI\", \"medida DAX com IA\", \"dashboard com MCP\", \"Power BI MCP\". Non-trigger: transformar planilha em dashboard genérico (use cloud-code-internal-tools) ou análise de dados sem Power BI."
---

# Power BI com Claude via MCP — Dashboard de 100% para 5% de Trabalho

Conectar o Claude ao Power BI Desktop por MCP muda o trabalho de
dashboard de lugar: a IA cria as medidas e os visuais, e você fica
com o refinamento — os 5% que exigem o seu julgamento. Quem já viveu
de escrever medida DAX sabe o tamanho disso: no caso relatado, a
criação de dashboard caiu de 100% de trabalho manual para ~5%.

Fonte: Karine Lago em "SACANI RESPONDE: A IA JÁ ESTÁ FORA DO
CONTROLE HUMANO?" (Além da Ciência #22, `T7eak9hogNs`, 2026-06-22).
Ex-Excel e Power BI, ela conecta o Claude ao Power BI Desktop via
conector MCP e nunca mais escreveu uma medida (`SUM`, `AVERAGE`,
`CALCULATE`) na mão — e alerta: relatório crítico nunca fica com
a IA "aleatória", sem controle humano.

**Princípio central:** a IA escreve a medida, você valida o número.
Medida DAX errada não avisa que está errada — ela só mostra um número
plausível e errado. O humano existe para conferir o resultado contra
um valor que ele já conhece.

## Quando usar

- Criar medidas DAX novas (soma, média, CALCULATE com filtro, mesmo
  período do ano anterior) sem escrever a fórmula na mão.
- Montar visuais e páginas de dashboard por linguagem natural ("mostre
  vendas por região, comparando com o ano passado").
- Ajustar um modelo existente: renomear medidas, criar variações,
  padronizar nomes.
- Explicar um modelo que você herdou ("o que esta medida calcula?").

Não use para: relatórios críticos sem revisão humana (o controle é
obrigatório — veja § 4); transformar planilha solta em dashboard
genérico sem modelo (isso é `cloud-code-internal-tools`); nem para
análise de dados fora do Power BI.

## Setup — conectar o Claude ao Power BI

1. **Servidor MCP do Power BI** — instale/configure o conector MCP
   que expõe o modelo do Power BI Desktop ao Claude (base de dados,
   medidas e visuais). O conector é a ponte: sem ele, o Claude não
   enxerga o modelo.
2. **Conecte o Claude Code (ou Claude Desktop)** ao servidor MCP.
   Confira que o Claude lista as ferramentas do Power BI antes de
   pedir qualquer coisa.
3. **Abra o modelo no Power BI Desktop** — o Claude atua sobre o
   modelo aberto. Feche outros arquivos para não misturar contexto.
4. **Primeiro pedido pequeno** — peça uma medida simples que você já
   conhece o resultado ("soma de vendas"). Valide o número antes de
   pedir qualquer coisa maior. Se a primeira medida vem errada, o
   setup está errado — não o modelo.

## Workflow — do pedido ao número validado

### 1. Peça em linguagem natural, com o critério junto

Peça a medida dizendo **o que ela deve calcular e como conferir**:

```text
"Crie a medida 'Vendas Ano Anterior': soma de vendas no mesmo período
do ano anterior. Confira: em janeiro/2026 o valor deve ser igual ao
de janeiro/2025."
```

O critério de conferência no pedido é o que impede a IA de entregar
um número plausível e errado. Sem critério, você só descobre o erro
quando alguém de fora aponta.

### 2. Valide a medida contra um valor conhecido

Toda medida nova passa por esta checagem antes de entrar no visual:

| Checagem | Como fazer |
|---|---|
| Total confere? | Some a medida num cartão e compare com o total que você já conhece (planilha, relatório antigo) |
| Filtro respeita o contexto? | Aplique um filtro (ex.: uma região) e veja se o número muda como deveria |
| Ano anterior bate? | Compare o valor com o ano anterior real, não com a memória |
| Zero/divisão? | Teste com período sem vendas — a medida deve retornar em branco ou zero, nunca erro |

Se qualquer checagem falhar, não ajuste o visual: volte e corrija
a medida. Visual bonito em cima de medida errada é o pior cenário —
ninguém desconfia do número.

### 3. Monte o visual por linguagem natural

Com as medidas validadas, peça o visual: "crie um gráfico de barras
com vendas por região, com a linha do ano anterior". Revise: título,
eixo, formato de número, ordem. O visual é onde o seu julgamento
estético entra — a IA monta, você dirige.

### 4. O que NUNCA fica com a IA sozinha

- **Relatórios críticos** (financeiro, regulatório, diretoria):
  a IA pode rascunhar, mas a versão final passa por revisão humana
  completa, medida por medida. "Nunca deixar a IA aleatória em
  relatório crítico" é a regra da fonte — e é a regra aqui.
- **Medida que alimenta decisão de dinheiro** sem a checagem do § 2.
- **Publicação no Service sem revisar**: o que vai para o ar é o que
  você validou, não o que a IA gerou.

## Medidas que a IA acerta bem (e as que exigem atenção)

| Tipo | Dificuldade | Atenção |
|---|---|---|
| `SUM`, `AVERAGE` simples | Baixa | Quase sempre certa; confira o total |
| `CALCULATE` com filtro | Média | Confira que o filtro é o pedido — filtro trocado é o erro mais comum |
| Mesmo período do ano anterior | Média | Confira contra o ano real; função de inteligência de tempo exige calendário contínuo |
| Medidas com contexto de linha vs. filtro | Alta | Peça a explicação da medida junto ("explique o que esta medida calcula") e leia antes de usar |
| Modelo com relacionamentos complexos | Alta | Se o modelo tem vários relacionamentos, peça a medida e a explicação; relacionamento errado gera número errado silencioso |

## Exemplo

```text
Pedido: "Crie a medida 'Ticket Médio': AVERAGE de valor por pedido.
Confira: em março/2026 o ticket deve ser R$ X (valor que eu já sei)."
Claude: cria a medida via MCP e mostra a fórmula DAX gerada.
Você: confere o cartão com o valor conhecido → bate → usa no visual.
Você: pede o visual "ticket médio por mês, com linha do ano anterior".
Resultado: dashboard pronto com você só no refinamento (os 5%).
Nunca: publicar o dashboard sem conferir o total de uma medida nova.
```

## Related skills

- `cloud-code-internal-tools` — só cita o Power BI como comparação (planilha → dashboard); use quando o ponto de partida for planilha, não modelo Power BI
- `mcp-server-patterns` — fundamentos de MCP: como o conector expõe ferramentas ao agente
- `anti-hallucination` — verificar antes de afirmar; medida DAX errada é alucinação com número
- `agent-guardrails` — gates humanos para ações de impacto; relatório crítico é gate obrigatório
- `vibe-coding-seguro` — o mesmo raciocínio protótipo → revisão → produção, aplicado a artefatos de dados
