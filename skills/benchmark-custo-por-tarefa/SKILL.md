---
name: benchmark-custo-por-tarefa
description: Use when deciding which model/effort level should run a recurring skill or task, based on measured cost per completed task — not price per token. Runs the same task on 4-5 model/effort combinations, scores quality against a minimum rubric, and picks the cheapest that passes. Triggers on "qual modelo pra essa tarefa", "tá gastando muito token", "modelo barato sai caro?", "auditoria de custo das skills", "vale usar o modelo de fronteira nisso?". Non-triggers: routing policy once the choice is made (roteamento-modelos-baratos), token budget/tiers as management discipline (finops-tokens-ia), choosing models by public benchmarks (agentic-benchmark-top5).
---

# Skill: Benchmark de custo por tarefa — barato por token pode sair caro

Modelo barato que gasta o triplo de tokens, erra e pede
retrabalho custa mais por tarefa entregue que o modelo caro
que acerta de primeira. Preço por token é propaganda; custo
por tarefa concluída com qualidade aceitável é o número que
decide. E isso só aparece medindo na sua tarefa, não em
benchmark público.

## O teste do gênio

Antes de medir, a pergunta de triagem: "se um gênio executasse
esta tarefa, eu ficaria animado ou seria desperdício dele?"
Relatório diário previsível, triagem, formatação — desperdício:
candidato a modelo categoria B com esforço mínimo, ou até a
código puro sem IA (ver automacao-deterministica). Risco alto,
julgamento estratégico, irreversível — aí o gênio se paga.

## Protocolo comparativo

1. **Congele a tarefa:** mesmo input, mesma skill, mesmo
   critério de pronto para todos os candidatos. Input de
   mentira não vale: use um caso real recente.
2. **Candidatos:** 4–5 combinações de modelo × nível de
   esforço (fronteira/esforço alto, fronteira/esforço mínimo,
   categoria B, barato). Esforço é variável, não detalhe:
   modelo bom com esforço mínimo costuma ser o ponto doce.
3. **Meça o custo inteiro:** tokens de entrada + saída +
   retrabalho até passar na rubrica. Rodada que falhou e foi
   refeita entra na conta do modelo que falhou.
4. **Rubrica mínima antes de rodar:** o que é "qualidade
   aceitável" nesta tarefa, em itens conferíveis (formato,
   números batendo com a fonte, nenhum campo inventado).
   Sem rubrica escrita antes, o teste vira gosto pessoal.
5. **Decida e registre:** o mais barato que passa na rubrica
   vira o padrão daquela skill, com data e números anotados
   junto dela. Empate de custo: fica o de melhor qualidade.

## Reauditoria

Modelo novo, versão nova ou preço novo invalidam a decisão
antiga — não a tarefa inteira, só o comparativo. Refaça o
teste quando trocar de modelo (o "upgrade" pode custar mais
por tarefa que o anterior) e numa revisão periódica das
skills que rodam todo dia: é nelas que uma diferença pequena
por execução vira a conta do mês. Skill circunstancial, que
roda uma vez por mês, não merece benchmark: use o padrão e
gaste o tempo em outra coisa.
