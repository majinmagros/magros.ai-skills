---
name: muse-assistente-pessoal
description: "Use when using Meta's Muse as a personal assistant (B2C) — setup with Gmail/Calendar, voice commands, Spaces, 24/7 always-on monitoring, Charm/Watch, events, flights, everyday orders. Triggers on \"muse assistente pessoal\", \"muse no dia a dia\", \"pedir pelo muse\", \"muse check-in voo\", \"muse monitorar\". Non-trigger: the Spark coding model / Muse Code terminal agent (use meta-muse-spark)."
metadata:
  origin: ECC
---

# Muse Assistente Pessoal — playbook B2C

Playbook do Muse (Meta) como **assistente pessoal 24/7**: ele pede, agenda,
monitora e resolve enquanto você vive — o computador dele nunca desliga,
mesmo com seu celular e PC desligados.

> Não confunda com `meta-muse-spark`: aquela skill é do **modelo Spark**
> e do agente de código no terminal. Esta aqui é do **produto Muse**
> para o consumidor (muse.ai, app, voz, Charm, Watch).

Fonte: biragreffe, "How to use MUSE better than 99% of people"
(`8ACiLH3M_A0`, 2026-12-03, dia do lançamento do Muse no Brasil).

## Quando usar (gatilhos)

- "Configura o Muse pra mim"
- "Pede um açaí / faz um pedido no iFood pelo Muse"
- "Faz check-in do meu voo, tô no carro"
- "Quero ir nesse evento, faz o check-in"
- "Monitora esse grupo / essa vaga / esse voo pra mim"
- "Cria um chat pra cada tarefa"

## 1. Setup inicial (uma vez)

1. **Conecte Gmail + Google Calendar** — sem isso o Muse não lê e-mail,
   não agenda nada e não sabe da sua agenda.
2. **Conecte o cofre de senhas** (`muse-cofre-senhas`) — iFood, Magalu,
   Todoist, apps de banco: sem senha salva, o agente trava no login e
   pede pra você fazer na mão.
3. **Ative os canais de voz**: app no celular, Apple Watch e, se tiver,
   o Charm (botão wearable). Comando de voz é o uso principal no dia a dia.
4. **Diga quem você é**: perfil, cidade/bairro, preferências (ex.: eventos
   no Cubo Itaú, Faria Lima ou Meta; comida, orçamento). O agente usa esse
   contexto em toda tarefa.

## 2. Regra de ouro do contexto: 1 chat por tarefa

- **Um chat novo por tarefa.** Nunca jogue tudo num único mega-chat:
  a qualidade cai conforme o contexto cresce.
- Dentro de um chat, o Muse gerencia o contexto daquela tarefa; quando
  trocar de assunto, abra outro chat e, se precisar, peça pra ele
  resumir o anterior.
- Rotinas fixas viram **skill pessoal** (`criar-skill` § rotina):
  ex.: "todo dia às 8h, cheque a planilha de comprovantes e marque
  os pagos".

## 3. Tarefas do dia a dia (o que pedir)

| Pedido | Como pedir | O que o Muse faz |
|---|---|---|
| Pedido de comida/mercado | "Pede um açaí no iFood" (pode ser por voz, do relógio, correndo) | Abre o app, monta o pedido, confirma com você antes de pagar |
| Check-in de voo | "Faz check-in no voo X, tô no carro" | Faz o check-in por você; se ficar sem internet no voo, ele faz sozinho |
| Eventos | "Quero ir nesse evento, faz o check-in" / "que eventos tem no Cubo Itaú ou na Faria Lima?" | Garimpa eventos na região, registra e faz check-in |
| Orçamentos | "Solicita orçamentos de móveis planejados e me traz a lista" | Ver `muse-orcamentos` |
| Ligações chatas | "Liga pra pizzaria e vê o horário" | Ver `muse-ligacoes-ia` (ainda não liberado no Brasil) |
| Monitoramento 24/7 | "Me avisa quando surgir vaga X / quando o voo mudar" | O computador dele roda sempre; te avisa no WhatsApp/app |

## 4. Guardrails

- **Pagamento sempre com confirmação**: o Muse mostra o pedido/valor
  antes de fechar. Nunca autorize pagamento automático sem teto.
- **Sem senha no cofre = sem ação**: se ele pedir senha no meio da tarefa,
  salve no cofre primeiro; não cole senha no chat.
- **Disponibilidade varia por país**: algumas funções do vídeo (Muse Mail,
  ligações por IA) **não estavam disponíveis no Brasil** na gravação
  (2026-12-03) por regulação. Confirme antes de prometer.
- **Não é o agente de código**: tarefa de programar vai para o Muse Code
  (`meta-muse-spark`), não para o assistente pessoal.

## Exemplo

```text
Você (voz, no carro): "faz check-in no meu voo das 18h"
Muse: faz o check-in, te manda o cartão de embarque
Você: "pede um açaí no iFood pra quando eu chegar"
Muse: monta o pedido, mostra o valor, você confirma, pedido feito
```

## Skills relacionadas

- `muse-orcamentos` — pedir orçamentos por e-mail
- `muse-spaces` — mini-apps pessoais que se atualizam
- `muse-cofre-senhas` — cofre de senhas do agente
- `muse-ligacoes-ia` — ligações por IA
- `agente-revisor-leve` — revisar qualquer entregável antes de aceitar
- `email-ops` — triagem e auditoria de descadastro da caixa de entrada
- `criar-skill` — transformar rotina em skill pessoal agendada
