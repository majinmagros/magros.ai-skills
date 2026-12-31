---
name: dinheiro-esquecido
description: Use when the user wants to find money left on the table — refunds never requested, reimbursements pending, forgotten balances, subscriptions to cancel, credits and cashback unclaimed. Triggers on "dinheiro esquecido", "reembolso pendente", "grana parada", "o que eu tenho pra receber", "caça reembolso no e-mail". Searches connected email/accounts, builds a verified list with amounts and deadlines, and only acts with approval per item.
---

# Skill: Dinheiro-esquecido — caça à grana parada

Varre e-mail e contas conectadas atrás de dinheiro que já é do usuário,
mas nunca foi resgatado: reembolso não pedido, devolução parada,
saldo esquecido, crédito/cashback, assinatura esquecida cobrando.
Entrega lista verificada com valor, prazo e próximo passo — agir só
com aprovação item a item.

## Quando usar (gatilhos)

- "Procura dinheiro esquecido no meu e-mail"
- "Tenho algum reembolso pendente?"
- "Que grana eu deixei na mesa?"
- "Varre minhas assinaturas e créditos"

## Exemplo

```text
Achados verificados (3):
1. Reembolso plano de saúde — R$ 516, prazo 30 dias — falta enviar NF
2. Crédito loja X — R$ 89, vence em 12 dias
3. Assinatura esquecida — R$ 29,90/mês desde mar/2026
Total recuperável: R$ 605 + R$ 29,90/mês
```

## 1. Fontes a varrer (só conectadas e autorizadas)

- E-mail: recibos, "reembolso", "estorno", "crédito", "cashback",
  "saldo", "devolução", "assinatura renovada", cobranças repetidas.
- Extratos/faturas que o usuário fornecer: cobrança duplicada,
  assinatura sem uso, tarifa contestável.
- Programas públicos de valores esquecidos, quando existirem no país
  do usuário — orientar a consulta oficial, nunca pedir senha.

## 2. Processo

1. **Coletar** candidatos com evidência (remetente, data, valor).
2. **Verificar** cada um: ainda vale? prazo? já foi resgatado?
   Sem evidência atual, marca como "a confirmar", não como achado.
3. **Somar** o total recuperável separando: resgate único × economia
   mensal recorrente (cancelamento/renegociação).
4. **Priorizar** por prazo de vencimento, depois por valor.
5. **Agir item a item** só com aprovação explícita de cada um:
   enviar pedido, cancelar, contestar. Nada em massa sem revisão.

## 3. Regras

- Nunca inventar valor: sem número na fonte, escreve "valor a confirmar".
- Nunca pedir senha, código ou dado bancário; resgate oficial é o
  usuário quem conclui quando exige identidade.
- Cobrança contestada ≠ dinheiro garantido: reportar status real
  (pedido enviado, em análise, aprovado, caiu na conta).
- Privacidade: achado financeiro não vai pra post, log público nem
  memória compartilhada sem o usuário pedir.
