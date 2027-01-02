---
name: nao-seja-o-gatilho
description: Use when the owner personally triggers recurring agent work every day — pasting the same command at 8am, remembering to ask for the report, firing each skill by hand — and wants to stop being the trigger. Audits manual triggers, separates circumstantial from recurring, schedules the recurring ones, and decides global vs per-repository scope. Triggers on "todo dia eu mando o mesmo comando", "tenho que lembrar de pedir", "automatiza o disparo", "skill global ou do projeto?", "não quero ser o gatilho". Non-triggers: scheduling mechanics of a specific platform (routines), measuring all manual work in clicks (auditoria-de-cliques), watching a page for changes (vigia-de-pagina).
---

# Skill: Não seja o gatilho — quem dispara todo dia é o relógio

Criar a skill é metade do caminho; a outra metade é sair do
meio. Comando que o dono cola todo dia às 8h é trabalho
inútil disfarçado de rápido — funciona com três skills e
desaba com trinta. Se a tarefa tem dia e hora certos, o
gatilho é o agendamento, não a memória do dono.

## Auditoria de gatilhos

Liste tudo que o dono dispara na mão e classifique:

- **Circunstancial** — depende de contexto, julgamento ou
  vontade do momento. Fica manual, sob demanda, sem culpa.
- **Recorrente previsível** — mesmo comando, mesmo horário,
  mesmo formato de entrega. Candidato a agendamento.
- **Recorrente com aprovação** — roda sozinho até o ponto de
  publicar/enviar/gastar, e para esperando o sim do dono.
  Automatizar o disparo não é automatizar a decisão.

## Agendar sem perder o controle

1. Cada item agendado nasce com: horário, o que entrega, onde
   entrega, e o que faz se falhar (avisa quem, tenta de novo
   quantas vezes, para quando).
2. **Inventário visível do que roda sozinho** — uma lista só,
   consultável, com próxima execução de cada item. Automação
   esquecida rodando no escuro é como se perde o controle:
   ninguém sabe o que está ligado, nem por quê.
3. Faxina periódica: item que ninguém lê mais sai do
   agendamento. Gatilho automático de coisa morta é só ruído
   pontual.

## Escopo: global ou por repositório

- **Global** — canivete suíço: roda em qualquer sessão/pasta.
  Para o que é do dono, não do projeto: e-mail, mensagens,
  áudio, acesso ao GitHub, relatórios pessoais.
- **Por repositório/pasta** — só existe dentro daquele projeto.
  Para o que depende dos arquivos, regras e contexto dali;
  fora dali, nem aparece para confundir.
- Na dúvida, comece por repositório: promover a global depois
  é fácil; descobrir que uma skill de projeto rodou na pasta
  errada sai caro.

## O teste final

Uma semana sem o dono disparar nada na mão: o que deixou de
acontecer era circunstancial de verdade ou era recorrente
disfarçado? O que faltou e fazia falta entra no agendamento;
o que ninguém sentiu falta provavelmente pode morrer.
