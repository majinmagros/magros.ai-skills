---
name: muse-cofre-senhas
description: "Use when the agent needs to log into the user's apps and act — password vault setup, per-app credentials, and security guardrails. Triggers on \"cofre de senhas muse\", \"salva minha senha pro agente\", \"agente logar no ifood\", \"senha do app pro muse\". Non-trigger: second-brain password ledger (use context-ledger)."
metadata:
  origin: ECC
---

# Muse Cofre de Senhas — o agente loga nos seus apps

O Muse tem um **gerenciador/cofre de senhas**: você salva as credenciais dos
seus apps (iFood, Magalu, YouTube, Instagram, Todoist) e o agente usa elas
para logar e agir por você — pedir, agendar, fazer check-in — sem te
interromper pedindo senha no meio da tarefa.

Fonte: biragreffe, "How to use MUSE better than 99% of people"
(`8ACiLH3M_A0`, 2026-12-03).

> Não confunda com `context-ledger`: aquele usa um cofre 1Password
> dentro de um ledger de segunda-cérebro. Este aqui é o cofre **do
> próprio Muse**, para o agente agir nos seus apps.

## Quando usar (gatilhos)

- "Salva minha senha do iFood pro Muse"
- "O Muse pediu senha no meio do check-in"
- "Quero que o agente logue nos meus apps"
- "Cofre de senhas do Muse"

## 1. Setup (uma vez por app)

1. **Liste os apps que o agente vai usar**: iFood, Magalu, Todoist,
   YouTube, Instagram, app de banco — só os que têm tarefa real.
2. **Salve 1 credencial por app no cofre**: login + senha (+ 2FA, se o
   app exigir — veja § 3). Teste o login 1x com o agente assistindo.
3. **Dê o escopo mínimo**: o agente usa a credencial só para as tarefas
   que você autorizou. Sem autorização, credencial parada não é usada.
4. **Revise 1x por mês**: app sem uso há 30 dias sai do cofre.

## 2. Por que o cofre existe (o problema que ele resolve)

Sem senha salva, o fluxo quebra no meio: o agente vai fazer o check-in,
o app pede a senha, ele não tem, e volta pra você fazer na mão — ou
seja, você fez o trabalho que delegou. Com o cofre, ele loga sozinho
e completa a tarefa.

## 3. Guardrails (segurança — leia antes de salvar qualquer senha)

- **Nunca cole senha no chat**: senha vai para o cofre, pela tela
  própria dele. Chat é texto; cofre é cofre.
- **2FA separado**: se o app tem autenticação em dois fatores, o cofre
  não substitui o segundo fator — você aprova no celular quando o
  agente pedir, ou cadastre o app autenticador no cofre, se suportado.
- **Banco e pagamento, com teto**: app de banco ou carteira só entra no
  cofre com limite de valor por transação e confirmação humana acima
  dele. Sem teto, sem credencial.
- **Senha única por app**: nunca reuse a mesma senha em 2 apps — se uma
  vazar, o agente perde os dois.
- **Revogue ao trocar de aparelho**: vendeu/trocou o celular? Revise o
  cofre e troque as senhas dos apps críticos.
- **O agente nunca mostra a senha**: se ele exibir uma senha em texto,
  trate como incidente — troque a senha e revise o cofre.

## Exemplo

```text
Você: "pede um açaí no iFood"
Sem cofre: Muse abre o iFood → pede login → trava → "qual sua senha?"
Com cofre: Muse loga sozinho → monta o pedido → mostra o valor →
você confirma → pedido feito.
```

## Skills relacionadas

- `muse-assistente-pessoal` — playbook geral do Muse B2C
- `agent-safety-guards` — camadas de defesa para agentes (allowlist, approval-gate)
- `context-ledger` — cofre 1Password dentro de ledger de segunda-cérebro
