---
name: ads-operator
description: Use when operating paid-traffic accounts through an AI agent — audit Google Ads / Meta Ads accounts, propose budget/bid/audience changes, execute mutations via API with human approval, and keep a hypothesis log per client. Triggers on "otimiza minha campanha", "audita a conta de ads", "pausa palavra cara", "escala o conjunto vencedor", "relatório de tráfego pago", "Google Ads via agente", "Meta Ads via agente", "ads operator". Non-triggers: competitor intel only (use analise-concorrentes), ad copy/angles with no account changes (use marketing-campaign). Outcome: audited account + approved change plan + executed mutations + hypothesis log.
metadata:
  origin: ECC
  module: business-content
  cost: high
  stability: beta
  defaultInstall: false
---

# Skill: ads-operator — Operação de Tráfego Pago via Agente

Opera contas de Google Ads e Meta Ads em loop fechado: **auditar (leitura) →
propor (plano + hipótese) → aprovar (humano, obrigatório p/ escrita) →
executar (API direta) → logar (hipótese por cliente)**. Baseado nos workflows
dos vídeos Ratos de IA (`Ji_E_Y92hmE`, `BuNVNP7FZUo`, `eavvcO-90Hk`, `5LyNOEOsVcU`).

## Validação Oficial

| Claim | Status | Fonte |
|---|---|---|
| Google Ads MCP oficial, Python, **read-only** (`list_accessible_customers`, `search` GAQL, `get_resource_metadata`) | PASS: | https://developers.google.com/google-ads/api/docs/developer-toolkit/mcp-server + https://github.com/googleads/google-ads-mcp |
| Meta Ads MCP oficial, remoto `https://mcp.facebook.com/ads`, cria/gerencia via agente (app + permissão `ads_mcp_management`) | PASS: | https://developers.facebook.com/documentation/ads-commerce/ads-ai-connectors/ads-mcp-server/ads-mcp-server-overview + blog 2026-07-16 |
| Google Ads API mutations (write) via client libraries | PASS: | https://developers.google.com/google-ads/api |
| Meta Marketing API campaign/adset/ad structure | PASS: | https://developers.facebook.com/docs/marketing-api |
| Token Lean (MCP 55–135k/sessão vs API direta ~5k) | WARNING: vindo de 1 vídeo (`BuNVNP7FZUo`), não validado — medir no seu uso | vídeo, confirmar com `cost-aware-llm-pipeline` |

## Quando usar / NÃO usar

- **Usar**: auditar conta, propor e executar mudanças (pausar, trocar budget/lance, negativar termos, escalar conjunto), rotina de monitoramento (ex.: tráfego 7h), relatório multi-conta com dados reais.
- **NÃO usar**: só espionar concorrente → `analise-concorrentes`; só criar copy/ângulo sem mexer na conta → `marketing-campaign`; sentimento de mercado → `pesquisa-social`.

## Pipeline

### 0. Pré-requisitos (uma vez por cliente)

- Google: developer token + OAuth/service account; MCP oficial p/ leitura (ver `references/google-ads.md`).
- Meta: app com use case "Create & manage ads" + `ads_mcp_management` Advanced Access; MCP remoto p/ leitura (ver `references/meta-ads.md`).
- Registrar: contas, fuso, moeda, CPA/ROAS alvo, teto de gasto por mudança.

### 1. Auditar (sempre read-only primeiro)

- Google: `list_accessible_customers` → GAQL (`search`) em campanhas/grupos/termos: gasto, conversões, CPA, status, budget.
- Meta: listar contas → insights por campanha/adset/ad (gasto, CPA/ROAS, frequência, status).
- Entregar achados com números + ids exatos (nunca "parece caro" sem dado).

### 2. Propor (plano + hipótese, sem executar)

Para cada mudança: **o quê** (id + campo + valor atual → novo), **por quê**
(dado da auditoria), **impacto esperado**, **risco/teto** (ex.: "≤R$X/dia").
Formato padrão: tabela + 1 hipótese testável por mudança ("se pausar termo Y,
CPA cai ~Z% em 7 dias").

### 3. Aprovar (gate humano OBRIGATÓRIO para escrita)

- Nenhuma mutação sem `APROVADO` explícito do humano (no chat, ex.: "aprovado A1/A2").
- Mudanças de budget/lance acima do teto registrado → re-aprovação mesmo em rotina.
- Ver `agent-guardrails` p/ padrão approval-gate.

### 4. Executar (API direta, não MCP, p/ escrita)

- Google: mutations via Google Ads API (client library); Meta: Marketing API
  (Graph). MCPs oficiais servem p/ leitura/descoberta — escrita repetida via
  API é mais barata em tokens e mais controlável.

## Exemplo

```text
Auditoria: campanha C1, CPA R$48 (alvo R$30), termo Y gastou R$600 sem conversão
Proposta A1: pausar termo Y → hipótese: CPA cai ~15% em 7 dias (risco: -10% volume)
Gate: humano responde "aprovado A1" → executa via API → loga hipótese em cliente-x/log.md
```

## Conexão nativa via Muse (leva YouTube 2026-12-03)

Fonte: biragreffe, "How to use MUSE better than 99% of people"
(`8ACiLH3M_A0`). Além do MCP/API, o Muse conecta a conta de ads de
forma **nativa**: você vincula o Business Manager / conta de anúncios
na tela de conexões do Muse e passa a operar por linguagem natural —
pausar, subir, relatar e alertar — sem montar app nem MCP.

### Fluxo de conexão (uma vez por conta)
1. No Muse, abra as conexões e vincule o **Business Manager** e a
**conta de anúncios** (Meta; Google Ads segue o fluxo do § 0).
2. Confirme o acesso: liste as contas visíveis e confira se batem com
   as que você opera. Conta errada vinculada = relatório errado.
3. Registre como no § 0: fuso, moeda, CPA/ROAS alvo, teto de gasto
   por mudança.

### O que dá para pedir por voz/chat
- "Pausa a campanha X" / "sobe o orçamento do conjunto Y para R$ 100/dia"
- "Me traz o relatório de ontem" (gasto, CPA/ROAS, frequência)
- "Me alerta se o CPA passar de R$ 40" (alerta recorrente)

### Guardrails (valem as mesmas do pipeline)
- **Gate humano continua obrigatório** para qualquer escrita (§ 3):
  conexão nativa não é permissão automática. "Aprovado A1" antes de
  executar, sempre.
- **Teto por mudança**: acima do teto registrado, re-aprovação — mesmo
  que o pedido tenha vindo por voz no carro.
- **Verifique o que foi feito**: depois de cada execução, peça o
  comprovante (id da campanha + valor alterado) e confira no Ads Manager.
  Conexão nativa não dispensa prova.
- **Não misture contas**: se o Muse tem 2 BMs conectados, nomeie a conta
  em todo pedido ("na conta da Loja X, pausa..."). Pedido sem conta =
  parado até você especificar.