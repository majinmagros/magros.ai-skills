---
name: negociacao-de-conta
description: Use when the user wants a recurring bill reduced — phone, internet, streaming, bank fees, insurance. Triggers on "negocia minha conta", "baixa o valor do plano", "liga pra operadora pra mim", "conta tá cara". Prepares the negotiation script with competitor prices, runs it through the channel available (chat, WhatsApp, phone where supported), never accepts an offer without the owner's OK, and verifies the new amount on the next bill.
---

# Skill: Negociacao-de-conta — baixar conta recorrente sem perder tempo

Prepara e conduz a negociação de conta recorrente (operadora,
internet, streaming, tarifa, seguro): roteiro com preço de
concorrente, canal que existir, oferta só aceita com OK do dono e
conferência na fatura seguinte.

## Quando usar (gatilhos)

- "Minha conta de telefone/internet tá cara, negocia"
- "Baixa o valor desse plano"
- "Contesta essa tarifa pra mim"

## Exemplo

```text
Conta atual: R$ 144/mês. Concorrente equivalente: R$ 89.
Roteiro pronto + canal de chat da operadora.
Oferta recebida: R$ 60/mês por 12 meses — aceita? (só fecho com teu sim)
```

## 1. Preparação

- Fatura atual: valor, itens, fidelidade/multa, desde quando paga.
- Preço real de concorrente equivalente (mesma velocidade/pacote),
  com fonte e data — negociação sem alternativa é só reclamação.
- Piso do usuário: valor-alvo e o que ele aceita perder (canal,
  franquia) ou não.

## 2. Condução

- Canal disponível na região: chat/WhatsApp da empresa, ou ligação
  quando o agente tem essa função e o usuário autoriza se apresentar
  como representante.
- Identidade: nunca se passar pelo usuário sem autorização explícita
  e cadastro como autorizado quando a empresa exige.
- Cada oferta volta pro dono antes de aceitar; proposta com prazo
  curto ("só hoje") se registra por escrito (protocolo/print).
- Registrar protocolo de cada contato: número, atendente, horário,
  o que foi prometido.

## 3. Verificação

- Conferir a fatura seguinte: valor novo entrou? item removido
  voltou? Se não, reabrir com o protocolo na mão.
- Reportar economia real: mensal × 12, separando desconto temporário
  de redução permanente, com data de fim da promoção e alerta antes
  de ela expirar.

## 4. Regras

- Nunca aceitar fidelidade nova, troca de plano ou produto extra sem
  OK explícito — desconto que prende pode sair caro.
- Sem senha/código do usuário em chat; autenticação é dele.
- Se a empresa não baixa: apresentar troca de fornecedor com custo
  total comparado, decisão do dono.
