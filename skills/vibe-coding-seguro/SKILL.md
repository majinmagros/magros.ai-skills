---
name: vibe-coding-seguro
description: "Leve um sistema feito com vibe coding do protótipo à produção sem virar incidente: fluxo protótipo → revisão sênior → endurecimento → produção, com gate humano obrigatório e auditoria automatizada. Use quando um protótipo gerado por IA precisa virar sistema real com dados de verdade. Triggers on \"vibe coding seguro\", \"protótipo para produção\", \"revisão sênior vibe coding\", \"vibe coding em produção\", \"endurecer protótipo IA\". Non-trigger: só auditar um SaaS já pronto (use vibe-security-scanner) ou defender runtime contra prompt injection (use agent-guardrails)."
---

# Vibe Coding Seguro — Do Protótipo à Produção Sem Virar Incidente

Vibe coding é excelente para prototipar: qualquer pessoa, mesmo sem
programar, tira uma ideia do papel em horas. O erro é achar que o
protótipo **é** o sistema. Protótipo é rascunho — e rascunho em
produção, com dados reais, vira incidente.

Fonte: pergunta da plateia em "SACANI RESPONDE: A IA JÁ ESTÁ FORA DO
CONTROLE HUMANO?" (Além da Ciência #22, `T7eak9hogNs`, 2026-06-22).
A resposta do episódio: vibe coding prototipa muito bem, mas o salto
para produção exige um profissional sênior que avalia o que a IA não
prevê — o contexto humano, os cliques em sequência que geram um
resultado que ninguém imaginou.

**Princípio central:** a IA constrói o que você pediu; o sênior
enxerga o que você não pediu e o que o usuário vai fazer com o
sistema. O gate humano não é burocracia — é a única parte do fluxo
que prevê o imprevisível.

## Quando usar

- Um protótipo gerado por IA (vibe coding) precisa virar sistema real.
- Você ou seu time usou vibe coding para criar algo com dados reais,
  login, pagamento ou exposição pública.
- Você precisa de um critério claro para dizer "isto pode ir para
  produção" — e de quem assina esse critério.
- Você quer evitar que o protótipo "que funciona na minha máquina"
  vire o sistema que atende todo mundo.

Não use para: auditar um SaaS já pronto (isso é o
`vibe-security-scanner`, que roda os scans); defender o runtime do
agente contra prompt injection e jailbreak (isso é
`agent-guardrails`); nem para prototipagem sem pretensão de
produção — protótipo que fica no seu computador não precisa de gate.

## O fluxo — 4 fases, 3 gates

```
Protótipo → [GATE 1: revisão sênior] → Endurecimento → [GATE 2: auditoria]
  → Homologação → [GATE 3: go-live] → Produção
```

Nenhuma fase pula o gate seguinte. "Funciona" não é critério de
produção — é critério de protótipo.

### Fase 1 — Protótipo (vibe coding livre)

- Gere à vontade: telas, fluxos, integrações. Vale tudo, inclusive
  gambiarra — é rascunho.
- Use **dados falsos**. Nunca conecte o protótipo a dados reais nesta
  fase: nem banco de produção, nem API com credencial real, nem
  planilha com dados de cliente.
- Ao final, escreva em uma página: o que o sistema faz, quem usa,
  quais dados toca. Essa página é a entrada do gate 1.

### GATE 1 — Revisão sênior (obrigatório, humano)

Um profissional sênior revisa o protótipo antes de qualquer
endurecimento. O que ele avalia — e que a IA não prevê:

| O que o sênior olha | Por que a IA não vê |
|---|---|
| Sequência de cliques | O usuário clica em A, depois B, depois A de novo — e o estado quebra. A IA testou o caminho feliz. |
| Dados expostos por acidente | Um campo "só para debug" que vaza dado de outro usuário. |
| Erro que vira acesso | Mensagem de erro que revela estrutura interna, ou falha que deixa o usuário dentro de onde não deveria. |
| Regra de negócio implícita | Aquela regra que "todo mundo sabe" e ninguém escreveu — o sênior sabe, a IA não. |
| O que falta quando dá errado | Sem log, sem rollback, sem "e se a API cair no meio?". Protótipo não pensa em falha. |

O sênior pode reprovar o protótipo — e reprovar é resultado válido.
Protótipo reprovado volta para a fase 1 com a lista do que mudar.
Protótipo aprovado vai para o endurecimento com a lista de riscos
que o sênior encontrou.

### Fase 2 — Endurecimento

- **Autenticação e autorização de verdade** — nada de "login falso
  para testar" sobrevivendo para produção.
- **Segredos fora do código** — chave, token e senha em variável de
  ambiente, nunca no fonte (veja `agent-config-audit`).
- **Validação de entrada** — todo input de usuário é validado no
  servidor, não só no front.
- **Logs e rollback** — o sistema registra o que faz e tem como
  desfazer. Sem isso, o primeiro erro é irreversível.
- **Rate limit e limites de uso** — o sistema não pode ser derrubado
  por um loop bobo nem estourar a fatura da API de IA.

### GATE 2 — Auditoria automatizada

Rode o `vibe-security-scanner` como ferramenta de auditoria dentro
do fluxo: os 5 vetores de falha + scans automatizados (ZAP,
GitLeaks, Bandit, Grype). Nenhum achado ALTO/CRÍTICO vai para
produção sem correção. Achados MÉDIO/BAIXO entram no backlog com
dono e prazo — não somem no silêncio.

### Fase 3 — Homologação e GATE 3 (go-live)

- Homologue com dados de teste realistas (nunca cópia de produção).
- Teste o caminho do usuário real, não só o caminho feliz.
- **Go-live é decisão humana com dono**: alguém assina "pode ir".
  Sem dono, não vai.

## Checklist — proteção de dados reais (antes da produção)

- [ ] Nenhum segredo no código nem no histórico do git
- [ ] Dados de produção isolados do ambiente de teste
- [ ] Acesso a dados limitado por usuário (ninguém vê dado alheio)
- [ ] Logs não registram senha, token ou dado sensível
- [ ] Backup e rollback testados (não só "existe backup")
- [ ] `vibe-security-scanner` sem achado ALTO/CRÍTICO pendente
- [ ] Dono do go-live definido e ciente

## A escada quebrada (o risco que ninguém conta)

Vibe coding deixa o júnior produzir como pleno — e o pleno como
sênior. O risco é a escada quebrar no meio: se ninguém mais aprende
a base (como a colega da plateia que "desaprendeu Excel" depois que
a IA passou a fazer tudo), daqui a alguns anos não há sênior para
fazer o gate 1. O fluxo desta skill só funciona se o sênior existir.

Regra prática: quem usa vibe coding para produzir deve, de tempos em
tempos, fazer o trabalho sem a IA — para não desaprender a base que
permite revisar o que a IA faz. O gate sênior de hoje é o júnior que
aprendeu a base ontem.

## Exemplo

```text
Protótipo: sistema interno de pedidos feito com vibe coding em 1 tarde
Gate 1: sênior encontra — sem validação de quantidade negativa (pedido
  de -5 itens zera o estoque); erro da API expõe o token no front
Endurecimento: validação no servidor, token para variável de ambiente,
  logs e rollback de pedido
Gate 2: vibe-security-scanner — 1 ALTO (token no histórico do git):
  rotacionado e removido; 2 MÉDIO para o backlog com dono
Go-live: assinado, com monitoramento na primeira semana
Nunca: subir o protótipo de sexta à noite "porque está funcionando"
```

## Related skills

- `vibe-security-scanner` — a auditoria automatizada do gate 2 (5 falhas + ZAP, GitLeaks, Bandit, Grype); use como ferramenta dentro deste fluxo
- `agent-guardrails` — gates humanos, allowlists e redlines; use para desenhar os gates 1 e 3
- `agent-config-audit` — segredos fora do código e do histórico; rode antes do go-live
- `anti-hallucination` — verificar antes de afirmar; vale para o que o sistema promete ao usuário
- `doctor` — revise o protótipo antes de endurecer: peso morto no código gerado vira custo permanente
