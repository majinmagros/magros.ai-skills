---
name: agente-revisor-leve
description: "Use when a deliverable needs a quick quality check before acceptance — spawn a reviewer agent to check any output (image, e-mail, CV, text), redo up to 3 times until quality is max. Triggers on \"revisa isso\", \"agente revisor\", \"confere antes de enviar\", \"revisão multiagente\", \"qualidade máxima\". Non-trigger: heavy blind-verifier loop for big creative builds (use gauntlet-loop)."
metadata:
  origin: ECC
---

# Agente Revisor Leve — loop de revisão com até 3 refações

Padrão multiagente do dia a dia: o agente principal **gera**, um agente
revisor **checa** o entregável contra o pedido original e, se não estiver
no nível, o principal **refaz** — no máximo **3 vezes**, até a qualidade
estar no máximo.

Fonte: biragreffe, "How to use MUSE better than 99% of people"
(`8ACiLH3M_A0`, 2026-12-03): o revisor confere imagem, e-mail de vaga e
currículo antes do envio.

> Não confunda com `gauntlet-loop`: aquele é um loop pesado de
> verificador cego para builds criativos grandes. Este aqui é o padrão
> leve e cotidiano, para qualquer entregável pequeno.

## Quando usar (gatilhos)

- "Revisa essa imagem antes de eu postar"
- "Confere se esse e-mail tá adequado pra vaga"
- "Revisa meu currículo antes de enviar"
- "Quero qualidade máxima nesse texto"

## 1. O loop (máx. 3 iterações)

1. **Gerar** — agente principal produz o entregável (imagem, e-mail, CV,
   texto) a partir do pedido original.
2. **Revisar** — spawne um agente revisor **separado**, com acesso ao
   pedido original + ao entregável. Ele responde só: APROVADO ou
   REPROVADO + lista curta do que está errado (máx. 5 itens, cada um
   com o trecho exato).
3. **Refazer** — se reprovado, o principal corrige **só os itens listados**
   e volta ao passo 2. Contador: 1, 2, 3.
4. **Parar** — aprovado OU 3 refações esgotadas. Com 3 esgotadas, entregue
   a melhor versão + a lista do que ficou pendente; **não** rode a 4ª vez.

## 2. O que o revisor checa (checklist por tipo)

| Entregável | Checar |
|---|---|
| Imagem | Fidelidade ao pedido, texto legível, sem artefato/elemento estranho |
| E-mail | Tom, destinatário certo, anexo certo, sem erro de português |
| Currículo | Adequação à vaga (keywords, cargo literal), formatação parser-safe |
| Texto/post | Clareza, sem AI-slop, CTA presente, sem afirmação inventada |

Regra: o revisor **não reescreve** — ele aponta. Quem reescreve é o
principal. Revisor que reescreve vira segundo autor e o loop perde o
controle de qualidade.

## 3. Guardrails

- **Teto de 3 refações, sem exceção**: loop infinito é o failure mode
  nº 1. Se 3 não bastaram, o problema é o pedido original — volte a ele.
- **Revisor independente**: não é o mesmo agente se auto-avaliando.
  Subagente separado, sem o histórico de geração.
- **Critério explícito antes de gerar**: o que é "qualidade máxima" para
  este entregável? Sem critério, o revisor reprova por gosto.
- **Custo**: 1 revisão ≈ 1 geração extra. Para entregável trivial
  (1 frase, 1 link), pule o loop.

## Exemplo

```text
Pedido: "gera um e-mail de candidatura pra vaga X"
1ª geração → revisor: REPROVADO — "currículo anexo é da versão antiga;
  e-mail não cita o cargo literal da vaga"
2ª geração (corrigido) → revisor: APROVADO
Entrega: e-mail + currículo certos, sem você ter lido nada no meio.
```

## Skills relacionadas

- `gauntlet-loop` — loop pesado de verificador cego (builds grandes)
- `score-loop` — loop gerador-avaliador com nota mínima e rubrica
- `curriculo-ats-optimizer` — o que o revisor checa num currículo
- `email-ops` — draft + verificação de envio do e-mail revisado
