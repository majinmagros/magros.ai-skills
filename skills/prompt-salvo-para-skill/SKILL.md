---
name: prompt-salvo-para-skill
description: Use when the user keeps saved prompts (vault, WhatsApp to self, notes app) or had one execution that came out great and wants to repeat it — convert the prompt/execution into a skill folder with frozen resources instead of copy-pasting a giant prompt every time. Triggers on "tenho esse prompt salvo", "esse prompt ficou bom, guarda", "transforma esse prompt em skill", "vault de prompts", "toda vez colo o mesmo prompt". Non-triggers: authoring a brand-new skill from scratch (criar-skill), improving a one-off prompt (prompt-builder), turning a book/PDF into a skill (book-to-skill).
---

# Skill: Prompt salvo vira skill — não cole o mesmo prompt duas vezes

Prompt salvo apodrece: o modelo muda, surgem versões com
pequenas variações, e cada uso repaga o custo de descrever
tudo em linguagem natural. Execução que ficou boa é matéria-
prima: o que se guarda não é o texto do pedido, é o caminho
pronto para repetir sem contexto nenhum.

## Triagem do inventário

Liste os prompts salvos e classifique cada um:

- **Descartar** — uso único já passou, ou o modelo atual faz
  sem instrução nenhuma.
- **Circunstancial** — depende de contexto que muda toda vez;
  continua prompt, curto.
- **Virar skill** — tarefa repetida com resultado previsível
  (relatório diário, post no mesmo formato, coleta + entrega).

Só o terceiro grupo vira pasta. Converter tudo é trocar um
vault bagunçado por outro.

## O que sai do prompt e vira recurso

1. **Template congelado** — layout/formato aprovado vira arquivo
   (HTML, markdown, planilha-modelo). O agente preenche
   variáveis; não redescreve "fundo laranja, degradê, primeiro
   card faturamento" a cada rodada nem decide layout do zero.
2. **Coleta pronta** — onde os dados moram, como buscar
   (script de request, query, caminho de arquivo), sem
   reler documentação toda vez. Credencial nunca dentro da
   skill: só a referência de onde ela vive.
3. **Checklist sequencial** — coleta → organização → produção,
   nesta ordem. Relatório antes de coletar dado não existe.
4. **Variáveis explícitas** — o que muda por execução (data,
   cliente, período) é parâmetro nomeado, não texto para o
   agente adivinhar no meio do prompt gigante.

## A pergunta que fecha a conversão

Antes de dar por pronta, pergunte ao agente: "rodando esta
skill do zero, sem histórico, onde você ainda gastaria token
à toa — e o que dá para deixar pronto agora para a próxima
vez custar menos?" Aplique o que for barato (template, script,
referência) e deixe o resto registrado.

## Teste sem contexto

Rode a skill numa sessão limpa, só com o comando dela. Se o
resultado sai no formato aprovado sem o dono colar nada além
das variáveis, a conversão funcionou — apague o prompt salvo.
Se precisou do prompt antigo para funcionar, a skill ainda é
um prompt disfarçado: volte ao passo dos recursos.
