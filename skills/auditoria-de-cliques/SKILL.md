---
name: auditoria-de-cliques
description: Use to find what to automate next by measuring residual human work — count the owner's manual clicks/actions per day, log anything done by hand 3+ times, and turn the list into a ranked automation backlog by frequency × cost. Triggers on "o que automatizar", "tô clicando demais", "quantos cliques eu dei hoje", "trabalho manual repetido", "onde a IA dá retorno", "gargalo da operação". Non-triggers: building the automation itself (use the domain skill), routing tasks to cheaper models (roteamento-modelos-baratos), deterministic vs LLM split of an existing pipeline (automacao-deterministica).
---

# Skill: Auditoria de cliques — medir o que sobrou pro humano

A maioria mede o quanto a IA fez. O sinal útil é o contrário:
quanto o dono ainda faz na mão. Cada clique que sobrou é um item
da fila do que automatizar — e automatizar fora do gargalo é
criar brinquedo caro que ninguém usa.

## Quando usar (gatilhos)

- "Não sei o que automatizar primeiro" / automação sem retorno.
- Dono virou o gargalo: aprova, copia, cola, confere tudo.
- Antes de contratar pessoa ou assinar ferramenta nova.

## 1. Contar antes de opinar (1 dia, sem ferramenta nova)

- Anotar tudo que o dono fizer na mão mais de 3 vezes no dia:
  copiar pedido, responder a mesma pergunta, preencher planilha,
  aprovar cartão, baixar e reenviar arquivo, conferir status.
- Pra cada item: quantas vezes, minutos por vez, e se exige
  julgamento dele ou só presença dele (clicar "sim" não é julgar).
- Se houver agente operando junto, ele reporta a contagem do dia
  e a média da semana — número visível cria pressão pra baixar.

## 2. Rankear pelo gargalo, não pelo brilho

- Pontuar cada item: frequência × minutos × custo de errar.
  O topo da lista é onde a IA dá retorno; o resto espera.
- Separar em três baldes:
  - **Automatizar já**: repetitivo, regra clara, erro reversível.
  - **Automatizar com aprovação**: mexe com dinheiro, publicação
    ou terceiro — agente prepara, dono só confirma (1 clique).
  - **Não automatizar**: julgamento, relação, exceção rara —
    automatizar aqui custa mais em correção do que economiza.
- Perguntar ao agente, com a lista na mão: "qual desses você
  assume primeiro, e o que precisa de mim pra assumir?"

## 3. Fechar o ciclo

- Automatizar um item por vez, do topo; medir cliques de novo
  na semana seguinte. Se a contagem não caiu, a automação só
  mudou o clique de lugar.
- Meta é tendência, não zero: clique de decisão fica; clique de
  transporte (copiar, colar, baixar, reenviar) tem que sumir.
- Revisar mensal: item novo que entrou na rotina manual entra
  na auditoria antes de virar hábito.

## Regras

- Nunca automatizar o que ainda não foi contado: sem contagem,
  a escolha é pelo vídeo que o dono viu, não pelo gargalo dele.
- Contagem é do trabalho do dono, não vigilância de funcionário;
  em equipe, auditar o cargo/processo, com a pessoa sabendo.
- Economia de clique que cria risco novo (publicar sem revisão,
  pagar sem conferir) entra no balde "com aprovação", sempre.
