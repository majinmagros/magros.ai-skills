---
name: vigia-de-pagina
description: Use when the user wants an agent to watch a specific web page and alert only when a concrete opening or change appears — medical appointment slot, course enrollment, show ticket, price drop, result publication. Defines the exact trigger (what counts as news), check cadence, an immediate test run to prove the watch works, and a stop/expiry condition so watches do not run forever. Triggers on "fica de olho nessa página", "me avisa quando abrir vaga", "vigia esse site", "quando sair o resultado me avisa", "watch this page". Non-triggers: AI/news digest monitoring (monitor-novidades-ia), uptime/infra monitoring, one-off price check now.
---

# Skill: Vigia de página — avisa só quando abrir

Pergunta termina na resposta; tarefa continua. Vigiar página é
delegar a parte chata — entrar no site toda hora — sem delegar
o julgamento: quem decide o que fazer com a vaga é o dono.

## O pedido exato (4 partes)

1. **O quê:** URL da página + o que procurar nela.
2. **Quando olhar:** cadência e horário ("todo dia às 8h",
   "de hora em hora no horário comercial").
3. **O que conta como novidade:** critério fechado, não "se tiver
   novidade" — "horário livre no sábado", "preço abaixo de
   R$ 900", "nome na lista de aprovados". Critério vago vira
   alerta à toa; alerta à toa vira alerta ignorado.
4. **Como avisar:** canal e formato ("mensagem curta com o
   horário e o link direto").

## Teste imediato, sempre

Logo depois de criar a vigia, rode uma conferência na hora e
mostre o que a página diz agora. Se a leitura bate com o site,
a vigia funciona; se o site bloqueia acesso automatizado, o
dono descobre hoje, não na semana que vem quando a vaga abrir.

## Limites e faxina

- Alguns sites bloqueiam esse tipo de acesso ou exigem login —
  declare isso no teste, não prometa o que a página não entrega.
- Toda vigia nasce com **condição de parada**: data de expiração,
  "para quando eu confirmar a vaga" ou revisão mensal. Vigia sem
  fim consome cota e vira ruído.
- Periodicamente liste as vigias ativas e cancele as mortas
  (ver revisao-permissoes-e-memoria).
- A vigia **avisa**; reservar, comprar ou inscrever é ação
  separada, com aprovação do dono no ato — vaga aberta some
  rápido, mas compra errada fica.
