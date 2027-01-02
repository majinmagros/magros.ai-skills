---
name: criterio-de-pronto
description: Use when delegating any non-trivial task to an AI agent, especially autonomous or overnight runs — close every request with three explicit phrases: done-when (verifiable acceptance criterion), stop-and-show-if (halt condition), and do-not-touch (protected zone), plus a checkpoint before destructive or unbounded work. Triggers on "deixa rodando", "trabalha sem parar", "não me faça pergunta", "tá pronto quando", "critério de aceite", "agente apagou tudo". Non-triggers: rubric hill-climbing with independent verifier (outcome-rubric-verification), pre-edit investigation gates (gateguard), permission/sandbox configuration (agent-guardrails).
---

# Skill: Critério de pronto — pronto quando, pare se, não mexa

Agente autônomo obedece literalmente: "trabalhe sem parar" vira
8.000 prints e 28 GB; "tire as 10 coisas mais pesadas do mapa"
apaga a cidade, porque a cidade era pesada mesmo. O erro não foi
do agente — faltou a frase que diz quando parar. "Faça um bom
trabalho" não é critério: ninguém consegue conferir.

## Quando usar (gatilhos)

- Qualquer delegação que rode sem o dono olhando (lote, madrugada,
  fila agendada, subagente em paralelo).
- Tarefa destrutiva ou irreversível: apagar, substituir, publicar,
  gastar crédito/dinheiro, mexer em produção.

## As três frases que fecham todo pedido importante

1. **"Tá pronto quando ___"** — critério verificável por quem
   não fez: "o boneco atravessa o mapa sem cair nem travar",
   "os 49 clipes existem e a narração casa frase a frase".
   Se não dá pra testar, não é critério, é desejo.
2. **"Pare e me mostre se ___"** — condição de parada: erro
   repetido, custo acima do teto, resultado fora do esperado,
   dúvida que muda o rumo. Parar e mostrar é sucesso, não falha;
   agente que esconde problema pra "não incomodar" custa caro.
3. **"Não mexa em ___"** — zona protegida explícita: arquivos,
   vídeos já publicados, preços, textos aprovados, o que já
   funciona. Só essa frase teria salvo a cidade apagada.

## Checkpoint antes do irreversível

- Antes de apagar/substituir em massa: salvar estado recuperável
  (commit, cópia, lista do que será removido) e, se o dono estiver
  disponível, mostrar a lista antes de executar.
- Teto de recurso faz parte do pedido: máximo de itens, créditos,
  tempo ou dinheiro — agente sem teto otimiza até estourar disco,
  cota ou paciência.
- Um agente só quando as etapas dependem uma da outra; dividir
  em paralelo só o que não espera ninguém (dividir tarefa
  sequencial piora o resultado, não acelera).

## Conferência na entrega

- Quem entrega reporta contra o critério, item a item: pronto
  porque X foi verificado assim; parou porque Y aconteceu.
- Critério não atingido não se maquia com "quase": ou volta pra
  fila com o motivo, ou o dono aceita a entrega parcial sabendo
  exatamente o que faltou.

## Regras

- Pedido sem as três frases em tarefa autônoma está incompleto —
  completar antes de disparar, nem que seja com o dono em 30s.
- "Não me faça pergunta" nunca cancela a condição de parada;
  autonomia sem freio é o acidente esperando a madrugada.
