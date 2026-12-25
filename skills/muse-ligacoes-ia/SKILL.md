---
name: muse-ligacoes-ia
description: "Use when asking the agent to make phone calls — cancel internet, call a pizzeria, check store hours — and return transcript + summary + calendar entry. Triggers on \"liga pra pizzaria\", \"cancela minha internet\", \"liga pra loja ver horário\", \"ligação por ia\". Availability: NOT yet available in Brazil at the video's recording (regulation)."
metadata:
  origin: ECC
---

# Muse Ligações por IA — o agente liga por você

O Muse faz **ligações telefônicas** no seu lugar: cancelar internet, ligar
para a pizzaria, perguntar o horário da loja. Ele fala, resolve e te
devolve **transcrição + resumo + entrada na agenda** (se for o caso).

Fonte: biragreffe, "How to use MUSE better than 99% of people"
(`8ACiLH3M_A0`, 2026-12-03).

## WARNING: Disponibilidade

**Esta função NÃO estava disponível no Brasil na gravação do vídeo
(2026-12-03), por regulação.** Não prometa ligações por IA a ninguém
antes de confirmar que a função foi liberada na sua conta/região.
Se indisponível, o fluxo abaixo vira roteiro para você ligar — o
agente prepara o que falar, mas quem disca é você.

## Quando usar (gatilhos)

- "Liga pra pizzaria e vê se tá aberto"
- "Cancela minha internet"
- "Liga pra loja e pergunta o horário"
- "Resolve isso por telefone pra mim"

## 1. O que informar (brief da ligação)

1. **Para quem**: nome do lugar/empresa + telefone (ou "ache o número").
2. **Objetivo**: 1 frase — "cancelar o plano de internet" / "saber o
   horário de funcionamento".
3. **Dados necessários**: protocolo, CPF, número do contrato — só os que
   a tarefa exige, e só se o canal for o cofre/aprovado (ver § 3).
4. **Limite de negociação**: até onde ele pode ir (ex.: "aceito desconto
   de até 20% pra não cancelar; acima disso, cancela").

## 2. Fluxo

1. **Prepare o roteiro**: o agente escreve o que vai dizer (objetivo,
   dados, limite) e mostra pra você aprovar antes de discar.
2. **Ligue**: o agente faz a chamada e conduz a conversa.
3. **Registre**: ao fim, ele entrega **transcrição completa + resumo
   em 3–5 linhas + protocolo** e, se houver compromisso (ex.: visita
   técnica), cria a **entrada na agenda**.
4. **Confirme**: você lê o resumo e confirma que o objetivo foi cumprido.
   Se não foi, ele liga de novo com o ajuste — ou escala pra você.

## 3. Guardrails

- **Aprovação antes de discar**: nenhuma ligação sem o roteiro aprovado.
  Ligação é ação externa irreversível.
- **Sem dados sensíveis por telefone sem necessidade**: CPF, senha e
  dados bancários só se o atendente exigir e o objetivo depender disso.
- **Identificação**: o agente se identifica como assistente de IA agindo
  por você, quando perguntado — não se passa por você.
- **Gravação e transcrição**: avise quando a lei local exigir consentimento
  para gravar; guarde a transcrição como prova (protocolo, data, hora).
- **Cancelamento é decisão humana**: o agente pode conduzir o cancelamento,
  mas o "cancela mesmo" final é seu.

## Exemplo

```text
Você: "liga pra minha operadora e cancela a internet; aceito ficar
se derem 20% de desconto"
Muse: aprova o roteiro → liga → negocia → volta com:
  Resumo: cancelamento evitado, desconto de 20% aplicado por 6 meses
  Protocolo: 123456 — transcrição anexa — sem entrada na agenda
```

## Skills relacionadas

- `muse-assistente-pessoal` — playbook geral do Muse B2C
- `muse-cofre-senhas` — credenciais que a ligação pode exigir
- `email-ops` — registro e follow-up por escrito do que foi resolvido
