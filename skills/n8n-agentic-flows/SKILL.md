---
name: n8n-agentic-flows
description: "Use when use para orquestrar agentes autônomos dentro do N8N 2.0 usando MCP, nós de IA (Gemini/Claude), guardrails, e automações visuais com triggers de webhooks/GitHub. Triggers em \"n8n\", \"automação visual\", \"nós de agentes\", \"guardrails n8n\", \"MCP no n8n\". Inclui matriz de decisão N8N vs Claude Code para escolher a ferramenta certa. Triggers on \"n8n-agentic-flows\", \"n8n agentic flows\", \"flows\", \"N8N ou Claude Code\"."
---

# Skill: N8N 2.0 Agentic Flows — Orquestração Visual com MCP

Framework para construir automações robustas e visualmente gerenciáveis usando o N8N 2.0 integrado com agentes de IA via MCP.

## Quando usar

- Criar fluxos de trabalho autônomos no N8N que exigem raciocínio complexo.
- Integrar agentes de IA com ferramentas locais via MCP (Model Context Protocol).
- Implementar guardrails (validação, fallback) entre nós de automação e LLMs.
- Conectar triggers de automação (webhook, GitHub, Cron, WhatsApp) a agentes orquestrados.

## Princípios de Design (N8N + Agentes)

1. **Separação de responsabilidade:** O N8N cuida da orquestração visual, triggers e I/O. A IA (agente MCP) cuida da lógica de decisão, processamento e transformação.
2. **Nós de IA como caixas pretas:** Cada nó de IA (LLM) no N8N deve receber apenas o contexto necessário para aquela tarefa. Evite passar o "mundo inteiro" em cada nó.
3. **Guardrails antes e depois:** Sempre valide o output de um nó de IA antes de passar para o próximo nó de automação.
4. **MCP para extensibilidade:** Use servidores MCP para que o agente tenha acesso às ferramentas (scripts locais, DB, APIs) que o N8N nativamente não orquestra bem.

## Matriz de decisão — N8N ou Claude Code?

Fonte: pergunta da plateia em "SACANI RESPONDE: A IA JÁ ESTÁ FORA
DO CONTROLE HUMANO?" (Além da Ciência #22, `T7eak9hogNs`, 2026-06-22):
Claude Code ou N8N para um projeto — serviço interno ou escalar para
outras empresas? A resposta do episódio vira o critério abaixo.

| Critério | N8N | Claude Code / agente |
|---|---|---|
| Você precisa controlar todas as camadas | PASS: Orquestração visual, triggers, I/O — tudo visível e auditável | FAIL: O agente decide o caminho; você vê o resultado |
| A IA é uma caixa-preta com guardrails | PASS: Nó de IA isolado, com validação antes e depois | WARNING: Possível, mas exige disciplina de escopo (veja `agent-guardrails`) |
| O fluxo precisa ser entendido por não-programadores | PASS: Visual, autoexplicativo | FAIL: Código e prompts |
| O trabalho é aberto, exploratório, com muito código novo | WARNING: Nós de código viram gambiarra | PASS: O agente escreve, testa e itera |
| Escalar para outras empresas (multi-tenant) | PASS: Mesmo fluxo, credenciais por cliente | WARNING: Cada deploy é um agente novo para configurar e auditar |
| Governança e auditabilidade estritas | PASS: Cada nó deixa trilha | WARNING: Trilha existe, mas é menos legível para auditor |

**Regra de decisão:**

- **Escolha N8N quando o controle importa mais que a velocidade de
  criação**: serviço interno com dados sensíveis, fluxo que outra
  pessoa precisa entender e auditar, ou quando a IA deve ficar
  contida num nó com guardrails nas bordas.
- **Escolha Claude Code / agente quando a criação importa mais que o
  controle**: protótipo, sistema novo com muito código, trabalho
  exploratório — e migre para N8N (ou endureça com guardrails) quando
  o sistema virar produção (veja `vibe-coding-seguro`).
- **Os dois combinam**: N8N orquestrando e chamando um agente Claude
  Code como nó de inteligência — o visual do N8N com o cérebro do
  agente. É o desenho recomendado quando o fluxo tem partes
  previsíveis (N8N) e partes que exigem raciocínio (agente).

**O N8N não está "com os dias contados".** O que muda é o jeito de
usar: fluxos passam a ser criados com IA nativa (a própria IA monta
o fluxo), e o valor do N8N migra da "montagem manual" para o
"controle das camadas". Quem aprende N8N hoje aprende a governar
fluxos com IA dentro — não a montar nó por nó para sempre.

## Pipeline sugerido no N8N

### 1. Camada de Orquestração (Trigger)
Defina o trigger: Webhook (p/ APIs externas), GitHub (p/ eventos de código), ou Schedule/Cron (p/ tarefas periódicas).

### 2. Camada de Contexto (Prepare)
Use nós de manipulação de dados para preparar o payload. Extraia apenas o essencial.

### 3. Camada de Inteligência (Agente via MCP)
Use o nó de agente do N8N (conectado a um modelo via MCP). O agente recebe a tarefa, chama ferramentas via MCP para realizar o trabalho necessário.

### 4. Camada de Validação (Guardrail)
Nó de Code (JavaScript/Python) ou nós nativos para validar se o output do agente segue o formato esperado, contém segredos, ou cumpre os requisitos.

### 5. Camada de Saída/Finalização
Ação final: POST em API, salvar em DB, enviar mensagem.

## Exemplo de Estrutura

- **Trigger:** Webhook recebendo dados de uma lead.
- **Node "Agente MCP":** O agente consulta um banco de dados via MCP para verificar se a lead é qualificada.
- **Node "Guardrail":** Valida se o output do agente está no formato JSON exigido.
- **Saída:** Envia email de qualificação via Gmail node.

## Skills relacionadas
- `mcp-server-patterns` — Fundamental para conectar o agente a ferramentas locais.
- `automation-audit-ops` — Para auditar os fluxos de trabalho no N8N.
- `team-agent-orchestration` — Para gerenciar múltiplos agentes dentro de um fluxo maior no N8N.
- `agent-guardrails` — Gates humanos, allowlists e redlines; a base da matriz de decisão N8N vs Claude Code.
- `vibe-coding-seguro` — O caminho protótipo → revisão sênior → produção quando o sistema criado no agente precisa endurecer.

## Anti-padrões

- **O "God Node":** Tentar colocar toda a lógica de um agente complexo dentro de um único nó de código no N8N.
- **Passar o mundo inteiro:** Enviar o payload gigantesco de um nó para o outro sem filtrar (estoura limite de token).
- **Sem validação:** Confiar cegamente no output do LLM sem nós de guardrail.
- **Ignorar MCP:** Tentar implementar lógica customizada de API em vez de usar servidores MCP (que já gerenciam autorização e contexto).

## Exemplo

```text
Webhook recebe lead → nó prepara payload mínimo → agente MCP consulta DB (qualificada?)
→ guardrail valida JSON → Gmail node envia qualificação
Nunca: god node com tudo dentro; payload gigante entre nós; LLM sem validação
```
