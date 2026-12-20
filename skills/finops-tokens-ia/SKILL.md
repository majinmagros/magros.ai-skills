---
name: finops-tokens-ia
description: "FinOps de tokens como disciplina de gestão: orçamento de tokens por time, política de tiers (fronteira para refinamento, barato de melhor qualidade para o dia a dia) e monitoramento contínuo de custo × qualidade. Use quando o gasto com tokens virou decisão de produto e de orçamento, não só de código. Triggers on \"FinOps de tokens\", \"orçamento de tokens\", \"custo de tokens por time\", \"token vale mais que dinheiro\", \"política de tiers de modelo\". Non-trigger: rastrear gasto de uma chamada (use cost-tracking) ou rotear chamadas para o modelo mais barato (use roteamento-modelos-baratos)."
---

# FinOps de Tokens — Token Vale Mais Que Dinheiro

Token é a unidade de valor do trabalho com IA. Quem trata token
como "detalhe técnico" descobre tarde demais que o orçamento do mês
acabou no dia 12 — ou que o time está usando modelo de fronteira
para tarefa que o modelo barato faria igual. FinOps de tokens é
a disciplina que impede os dois erros: orçamento, tiers e revisão
contínua de custo × qualidade.

Fonte: "SACANI RESPONDE: A IA JÁ ESTÁ FORA DO CONTROLE HUMANO?"
(Além da Ciência #22, `T7eak9hogNs`, 2026-06-22). A frase do
episódio — "token vale mais que dinheiro hoje" — resume a tese: o
modelo novo consome absurdamente mais porque é absurdamente mais
inteligente, e vale pagar por velocidade e qualidade. O erro é pagar
sem saber por quê.

**Princípio central:** token não é custo de infraestrutura — é
decisão de produto. Cada chamada de modelo é uma compra: você paga
por velocidade, qualidade ou as duas, e deve saber qual das duas
está comprando em cada chamada.

## Quando usar

- O gasto com tokens do time/squad precisa de orçamento, não de
  "vamos ver quanto vem na fatura".
- Você precisa decidir qual modelo usar para cada tipo de tarefa
  (refinamento, dia a dia, experimento) com critério, não com
  intuição.
- O custo × qualidade precisa ser revisado periodicamente — e
  alguém precisa ser dono dessa revisão.
- A empresa quer escalar o uso de IA sem escalar o gasto na mesma
  proporção.

Não use para: rastrear o gasto de uma chamada específica ou de um
pipeline (isso é `cost-tracking` / `cost-aware-llm-pipeline`);
rotear chamadas automaticamente para o modelo mais barato (isso é
`roteamento-modelos-baratos`); otimizar custo em lote ou por
sub-agente (isso é `agent-cost-optimization-batch` /
`sub-agent-cost-guard`). Esta skill é a camada de **gestão** acima
dessas ferramentas técnicas — ela decide a política; elas executam.

## Os 3 pilares

### 1. Orçamento por time/squad

- **Teto mensal por squad**, em tokens e em dinheiro, com dono
  nomeado. Sem dono, o teto é enfeite.
- **Divida o orçamento por tipo de uso**: refinamento/planejamento,
  operação do dia a dia, experimentos. Experimento sem teto separado
  come o orçamento da operação.
- **Alerta em 70% e 90%** do teto — não em 100%. Em 100% já é tarde:
  ou o time para, ou estoura. O alerta em 70% dá tempo de ajustar
  tiers antes do fim do mês.
- **Revisão mensal**: o que foi gasto, em quê, e se o gasto gerou o
  valor esperado. Gasto sem revisão vira "sempre foi assim".

### 2. Política de tiers

| Tier | Quando usar | Exemplo |
|---|---|---|
| **Fronteira** | Refinamento, planejamento, decisão que exige o melhor raciocínio | Revisar arquitetura, planejar incidente complexo, refinar texto final |
| **Barato de melhor qualidade** | Dia a dia: a tarefa comum, com qualidade suficiente | Classificar, resumir, gerar rascunho, responder rotina |
| **Leve/gratuito** | Triagem, teste, experimento descartável | "Isto vale um teste?" antes de gastar o modelo bom |

Regras da política:

- **Fronteira só com justificativa**: se a tarefa cabe no tier
  barato, o barato é o padrão. Fronteira é exceção, não padrão.
- **Experimento começa no tier leve**: prove que a ideia funciona
  antes de gastar o modelo bom nela.
- **Nenhum tier é para sempre**: o "barato de melhor qualidade"
  muda a cada lançamento de modelo. Revisão trimestral dos tiers
  (veja `agentic-benchmark-top5` para escolher por benchmark).
- **Documente a política onde o time lê** — tier sem documento é
  cada um usando o que quer.

### 3. Monitoramento de custo × qualidade

- **Custo por entrega, não por chamada**: quanto custou, em tokens,
  entregar aquele resultado? Chamada barata que precisa de 5
  tentativas sai mais cara que a chamada cara que acerta de primeira.
- **Qualidade medida, não sentida**: defina o que é "bom o
  suficiente" por tipo de tarefa antes de medir. Sem critério, toda
  discussão de custo vira opinião.
- **Comparação entre modelos no mesmo trabalho**: rode o mesmo
  trabalho nos dois tiers e compare custo total × qualidade
  entregue. A resposta quase nunca é "o mais barato" nem "o mais
  caro" — é "o mais barato que entrega a qualidade exigida".
- **Relatório mensal curto**: gasto por squad, por tier, por tipo de
  uso; 3 maiores desperdícios; 1 ajuste de política para o próximo
  mês. Uma página. Se o relatório tem 10 páginas, ninguém lê.

## Quando o consumo alto se justifica (e quando é desperdício)

| Justifica pagar mais | É desperdício |
|---|---|
| Velocidade que destrava o time (esperar 10 min custa mais que o token) | Reprocessar o mesmo trabalho porque o prompt estava ruim |
| Qualidade que evita retrabalho humano caro | Modelo de fronteira para tarefa repetitiva e simples |
| Refinamento final de entrega que vai para o cliente | Experimento sem hipótese, rodando no tier mais caro |
| Decisão que o humano não consegue revisar depois | Chamada sem cache para o mesmo input repetido |

A pergunta-guia antes de qualquer gasto alto: **"o que este token
compra que o tier abaixo não compra?"** Se a resposta for "nada que
eu consiga explicar", desce de tier.

## Exemplo

```text
Squad de sustentação, teto mensal: 50M tokens (dono: tech lead)
Uso: 60% dia a dia (tier barato), 25% refinamento (fronteira),
  15% experimentos (leve)
Alerta em 70%: experimento estourou — 2 testes sem hipótese
  consumiram 8M tokens no tier fronteira
Ajuste: experimento passa a começar no tier leve; fronteira só
  com hipótese escrita antes
Resultado no mês seguinte: mesmo volume de entregas, -30% de gasto
Nunca: "vamos ver quanto vem na fatura" como política de custo
```

## Related skills

- `cost-tracking` — rastreamento do gasto por chamada; esta skill define a política, aquela mede a execução
- `cost-aware-llm-pipeline` — custo no nível do pipeline; use como instrumento da política de tiers
- `roteamento-modelos-baratos` — roteamento automático para o modelo mais barato; use para executar o tier barato do dia a dia
- `agent-cost-optimization-batch` — otimização de custo em lote; use quando o volume justificar processamento em lote
- `sub-agent-cost-guard` — guard de custo por sub-agente; use como trava técnica do orçamento por squad
- `agentic-benchmark-top5` — escolha de modelo por benchmark; use na revisão trimestral dos tiers
