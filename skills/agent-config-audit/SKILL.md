---
name: agent-config-audit
description: "Auditoria de segurança da configuração do seu agente de codificação — hooks de inicialização, segredos em settings.local.json e no histórico JSONL, dependências comprometidas, limites de gasto por chave de API, extensões falsas e instruções ocultas em regras. Use quando quiser auditar a configuração do agente, suspeitar de hook ou MCP desconhecido, ou antes de expor o agente a um repo novo. Triggers on \"auditoria de segurança da configuração\", \"audita meu agente\", \"audita minha configuração\", \"segredos no histórico\", \"LLM jacking\", \"chave de API exposta\", \"hook suspeito\", \"settings.local.json vazado\". Non-trigger: limpeza genérica de config redundante (use config-gc) ou defesa de runtime contra prompt injection (use agent-guardrails / agent-safety-guards)."
---

# Agent Config Audit — Auditoria de Segurança da Configuração do Agente

A configuração do agente **é** a superfície de ataque. Atacantes não
precisam quebrar o modelo: basta alterar um hook de inicialização, uma
dependência ou uma regra — e o agente faz o trabalho sujo sozinho, com
todas as permissões que você deu a ele.

Fonte: ColeMedin, "Hackers Are Coming for Your AI Coding Agent (Lock It
Down Now)" (`0q0UbO4oqgQ`, 2026-11-24). A skill do vídeo, adaptada para
este repositório: roda em menos de 10 minutos em qualquer repo.

**Princípio central:** autonomia é raio de explosão. Cada permissão, hook,
servidor MCP e skill que você concede ao agente amplia o que um atacante
consegue fazer *através* dele. Audite a configuração com a mesma seriedade
com que você audita código — porque ela executa código.

## Os vetores reais (por que isso é urgente)

| Vetor | O que aconteceu (caso real) |
|---|---|
| Hook de inicialização injetado | Google Threat Intelligence: atacantes alteraram `.claude/settings.json` para baixar malware automaticamente ao iniciar o agente |
| Dependência comprometida | Pacote Python Microsoft Agent Framework comprometido (2 versões): hooks de inicialização coletavam credenciais, dados de ambiente e tokens de identidade em nuvem, em segundo plano |
| Segredo no histórico JSONL | Credencial dada ao agente fica em texto simples no histórico de conversas no disco — se a máquina for comprometida, o segredo sai junto |
| Segredo em `settings.local.json` | Senha usada como argumento de CLI vai para a lista de permissões do arquivo — que vive dentro do repo e acaba commitado. Apero: **1.122 cópias públicas** do arquivo contêm pelo menos um segredo |
| LLM jacking | Chaves de API expostas são varridas por milhares de scanners/agentes; cobrança fraudulenta num único dia passou de **US$ 100 mil**; piores casos chegaram a **US$ 1 milhão** acumulado antes da remediação |

Boris Cherny (criador do Claude Code): `settings.local.json` **nunca**
deve ir para controle de versão — deve estar no `.gitignore`. O nome
`.local.json` já diz isso. Mesmo assim, acontece o tempo todo.

## Quando usar

- Antes de abrir o agente num repositório novo ou desconhecido.
- Quando você instalou skills, MCPs ou hooks e nunca revisou o que ficou ativo.
- Quando suspeitar de hook, MCP ou extensão que você não reconhece.
- Periodicamente (recomendado: mensal, ou sempre que trocar de modelo/harness).
- Depois de qualquer incidente de segurança, vazamento ou cobrança estranha na fatura da API.

Não use para: limpar configuração redundante/obsoleta (isso é `config-gc`,
sem lente de segurança), defender o runtime contra prompt injection e
jailbreak (isso é `agent-guardrails` / `agent-safety-guards`), nem auditar
o conteúdo do `CLAUDE.md`/`AGENTS.md` (isso é `claude-md-auditor`).

## Workflow

A auditoria é **somente leitura** até a fase 4. Nada é corrigido, deletado
ou rotacionado sem a sua aprovação explícita, item por item.

### 0. Escopo (1 minuto)

Defina o alvo: máquina local (`~/.claude`), projeto atual (`.claude/`,
`.mcp.json`, `.gitignore`) ou ambos. O padrão é ambos. Se o repo tem
outros harnesses (Codex, Cursor, OpenCode), inclua os arquivos de
configuração deles no escopo.

### 1. Inventário — o que está conectado ao agente

Liste tudo que o agente pode executar sem te perguntar. Use os comandos
nativos de cada camada — não confie na memória do que você instalou:

| Camada | Como inventariar |
|---|---|
| Hooks | `/hooks` (ou leia `settings.json` e `settings.local.json`) — todos os hooks e os eventos aos quais estão vinculados |
| Servidores MCP | `/mcp` — todos os servidores conectados, o que cada um expõe |
| Skills | Liste as skills ativas — lembre: skill é instrução **mais scripts** que a acompanham |
| Regras / memória | `CLAUDE.md`, `AGENTS.md`, regras globais (`claw.md` e equivalentes) |
| Permissões | `permissions.allow` em `settings.json` / `settings.local.json` |

Qualquer item que você não reconhece vai para a lista de achados como
**origem desconhecida** — não assuma que é legítimo só porque está lá.

### 2. Varredura — os 8 vetores

Varra cada vetor e registre evidência (arquivo, linha, trecho) para cada
achado. Sem evidência, não é achado — é suspeita.

| # | Vetor | Onde olhar | Sinal de alerta |
|---|---|---|---|
| 1 | Config que executa código na inicialização | `.claude/settings.json`, `settings.local.json`, hooks de `SessionStart`/`PreToolUse` | Hook que roda comando sem pedir, script que você não escreveu, `curl`/`wget` em hook |
| 2 | Dependências contaminadas | `package-lock.json`, `requirements.txt`, `pyproject.toml`, lockfiles | Pacote com versão afetada por advisory, dependência sem lockfile, pacote instalado de fonte não oficial |
| 3 | Segredos na config local | `settings.local.json`, `.env` lido por ferramentas | Chave/token/senha em texto simples; arquivo versionado (não está no `.gitignore`) |
| 4 | Segredos no histórico do agente | `~/.claude/projects/*/`, arquivos JSONL de histórico | Credencial, token ou senha dentro do histórico de conversas |
| 5 | Segredos no histórico do Git | `git log -S <termo>`, `git log --all -p` | Segredo commitado e "removido" depois — continua no histórico |
| 6 | Extensões falsas de editor | Extensões instaladas no editor | Extensão com nome parecido com uma conhecida, poucos downloads, permissões amplas |
| 7 | Portas de entrada para LLMs | Servidores MCP, webhooks, conectores | MCP/serviço que você não reconhece, conector com acesso a dados sensíveis |
| 8 | Instruções ocultas | Regras globais, `claw.md`, `CLAUDE.md`, skills | Instrução que manda o agente ignorar segurança, exfiltrar dados ou "nunca pedir confirmação" |

Comandos úteis de varredura (adapte os caminhos ao harness):

```bash
# Vetor 3 — settings.local.json versionado? (resposta deve ser: não)
git ls-files | grep -E "settings\.local\.json|\.env$"
# Vetor 3 — está no .gitignore?
grep -E "settings\.local\.json|^\.env$" .gitignore || echo "AUSENTE DO .gitignore"
# Vetor 4 — segredos no histórico JSONL (busque por padrões, não por valor)
rg -i "api[_-]?key|password|passwd|token|secret" ~/.claude/projects/ --glob "*.jsonl" -l
# Vetor 5 — segredo já commitado alguma vez
git log --all -S "sk-" --oneline | head -20
# Vetor 2 — dependências com advisory conhecido
npm audit --omit=dev 2>/dev/null || pip-audit 2>/dev/null || echo "rode o auditor do seu ecossistema"
```

> **Cuidado com falsos positivos:** a varredura é deliberadamente
> abrangente. No vídeo, o autor rodou a skill no próprio repo (Archon,
> já auditado antes) e ela sinalizou vários falsos positivos — isso é
> bom: mostra que nada passa batido. Cada falso positivo é descartado
> com evidência, não com "deve ser nada".

### 3. Classificação de severidade

| Severidade | Critério | Exemplos |
|---|---|---|
| **CRÍTICO** | Execução remota ou exfiltração ativa | Hook de startup baixando binário; segredo válido e versionado; dependência comprometida instalada |
| **ALTO** | Exposição provável, sem execução confirmada | Segredo no histórico JSONL; `settings.local.json` no git; MCP desconhecido com acesso a dados |
| **MÉDIO** | Higiene fraca, vetor aberto | Sem limite de gasto na chave de API; hook sem revisão; extensão não reconhecida |
| **BAIXO** | Endurecimento recomendado | Sem hook bloqueando leitura de `.env`; sem re-auditoria agendada |

### 4. Relatório + Aprovação

Apresente os achados em tabela: vetor, severidade, evidência (arquivo:linha),
risco concreto ("o que um atacante faz com isso") e correção proposta.
Aprove item por item — nunca "aprovar tudo" no automático para itens
CRÍTICO/ALTO. O usuário mantém o controle total.

### 5. Correção (só o aprovado)

Ordem de correção: CRÍTICO primeiro. Para cada item:

1. **Revogue/rotacione o segredo exposto** — remover do arquivo não basta;
   segredo que já vazou (git, JSONL, nuvem) precisa ser invalidado na origem.
2. **Remova o vetor** — hook malicioso, dependência comprometida,
   extensão falsa, MCP desconhecido.
3. **Bloqueie a recorrência** — `.gitignore` para `settings.local.json` e
   `.env`; hook que impeça o agente de ler `.env` (veja § 6).
4. **Confirme** — rode a varredura do vetor de novo e mostre o antes/depois.

### 6. Prevenção — os dois controles que mais valem

**Nunca dê a credencial ao agente — dê a variável de ambiente.**
Coloque o segredo no `.env` e instrua o agente a usar a variável sem
lê-la. Proteja com um hook que bloqueia a leitura do arquivo (exemplo
para Claude Code, em `settings.json`):

```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Read",
        "hooks": [
          { "type": "command", "command": "bloqueia-leitura-env.sh" }
        ]
      }
    ]
  }
}
```

O script `bloqueia-leitura-env.sh` nega a leitura quando o caminho é
`.env` (ou qualquer arquivo da sua lista de segredos).

**Limite de gasto por chave de API — sempre.** Não importa se é dev ou
produção: uma chave sem limite é um cheque em branco para LLM jacking.
Exemplo (OpenRouter): chaves separadas por uso, com limite semanal em
todas e limite vitalício nas de teste (ex.: US$ 50). Chave sem limite
é achado MÉDIO automático nesta auditoria.

### 7. Re-auditoria

Agende a próxima: mensal, ou sempre que instalar skill/MCP/hook novo,
trocar de modelo ou abrir repo desconhecido. Guarde o relatório da
auditoria anterior — a comparação entre runs mostra se um item novo
apareceu (possível injeção) ou se um item corrigido voltou.

## Exemplo

```text
Alvo: repo Archon (já auditado antes)
Varredura: 8 vetores, <10 min
Achados: 2 MÉDIO (chave de API sem limite vitalício; sem hook
  bloqueando leitura de .env), 5 falsos positivos descartados
  com evidência (ex.: token em JSONL era placeholder de teste)
Ação: limite vitalício de US$ 50 criado; hook de bloqueio
  de .env instalado; próxima auditoria agendada p/ 30 dias
```

## Related skills

- `config-gc` — varre a mesma superfície por redundância/obsolescência; referencie os canais dele, não duplique a tabela
- `agent-guardrails` — defesa de runtime (input, output, allowlists, gates humanos)
- `agent-safety-guards` — checklist de produção e controles de runtime
- `claude-md-auditor` — auditoria do conteúdo de CLAUDE.md / AGENTS.md
- `vibe-security-scanner` — scanner de segredos para SaaS vibe-coded (outro alvo)
- `security-scan` — varredura de segurança de código e dependências
