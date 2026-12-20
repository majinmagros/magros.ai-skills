---
name: muse-spaces
description: "Use when creating or maintaining personal Spaces mini-apps in Muse — dashboards and boards that stay updated (finance dashboard from receipts, Kanban task board). Triggers on \"cria um space\", \"dashboard pessoal muse\", \"kanban no muse\", \"space de finanças\", \"mini-app muse\". Non-trigger: ops/Grafana dashboards (use dashboard-builder)."
metadata:
  origin: ECC
---

# Muse Spaces — mini-apps pessoais que se atualizam

Spaces são **espaços de trabalho** dentro do Muse: mini-apps pessoais que
ficam vivos e atualizados — um dashboard de finanças alimentado pelos seus
comprovantes, um Kanban de tarefas, um painel de rotina. Você abre o Space
e ele já está em dia, sem pedir nada de novo.

Fonte: biragreffe, "How to use MUSE better than 99% of people"
(`8ACiLH3M_A0`, 2026-12-03).

> Não confunda com `dashboard-builder`: aquele é dashboard de
> operação (Grafana/SigNoz). Este aqui é **pessoal** — suas finanças,
> suas tarefas, sua rotina.

## Quando usar (gatilhos)

- "Cria um Space de finanças pra mim"
- "Quero um Kanban das minhas tarefas no Muse"
- "Monta um painel que se atualiza sozinho"
- "Dashboard dos meus comprovantes"

## 1. O que um Space é (e o que não é)

- **É**: um app pequeno, com fonte de dados definida, que o Muse mantém
  atualizado (lê comprovantes, planilhas, tarefas e reflete no painel).
- **Não é**: um site público, um dashboard de operação, nem um chat.
  Se precisa de público ou de métricas de infra, não é Space.

## 2. Tipos prontos (comece por um)

| Space | Fonte de dados | O que mostra |
|---|---|---|
| Dashboard de finanças | Comprovantes + planilha de gastos | Gasto por categoria, mês a mês, contas a pagar |
| Kanban de tarefas | Sua lista de tarefas | A fazer / fazendo / feito, com dono e prazo |
| Rotina diária | Planilha de comprovantes de pagamento | O que já foi pago, o que falta, alerta do dia |
| Painel de monitoramento | Fontes que você vigia (vagas, voos, grupos) | Novidades desde a última visita |

## 3. Fluxo de criação

1. **Defina a fonte**: qual planilha, pasta de comprovantes ou lista o
   Space lê. Sem fonte definida, o Space vira um quadro estático.
2. **Defina a atualização**: quando ele se atualiza (a cada abertura,
   1x ao dia, quando chega dado novo). Regra: dado novo entra sozinho;
   o usuário só confere.
3. **Monte o layout mínimo**: 1 visão principal + no máximo 2 secundárias.
   Space com 10 abas ninguém abre.
4. **Teste com dados reais**: abra o Space 2 dias seguidos e confira se
   os números bateram com a fonte. Se divergir, a fonte está errada —
   conserte a fonte, não o Space.
5. **Ligue a rotina**: se o Space depende de checagem diária (ex.:
   "todo dia às 8h, cheque a planilha de comprovantes e marque os
   pagos"), registre como skill de rotina (`criar-skill` § rotina).

## 4. Guardrails

- **Fonte única de verdade**: o Space exibe; a planilha/pasta manda.
  Nunca edite o dado no Space esperando que a fonte acompanhe.
- **Dados sensíveis ficam no Space**: não publique o link do Space;
  comprovantes e finanças são pessoais.
- **1 Space = 1 assunto**: dashboard de finanças não vira Kanban.
  Space inchado morre sem uso.
- **Custo de tokens**: atualização automática consome tokens a cada ciclo;
  prefira atualizar na abertura ou 1x ao dia, não a cada minuto.

## Exemplo

```text
Você: "cria um Space pra minhas finanças com a planilha de comprovantes"
Muse: monta o dashboard (gasto por categoria + contas a pagar)
Todo dia às 8h: a rotina lê a planilha, marca os comprovantes pagos
Você abre o Space: tudo atualizado, sem pedir nada.
```

## Skills relacionadas

- `muse-assistente-pessoal` — playbook geral do Muse B2C
- `criar-skill` — transformar a rotina do Space em skill agendada
- `dashboard-builder` — dashboards de operação (Grafana/SigNoz)
- `routines` — agendar sessões autônomas do agente
