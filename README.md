# magros.ai-skills

Biblioteca pessoal de skills de IA para agentes de código (Claude Code, OpenCode, Codex, etc.).

> 🧑 **Feito por uma pessoa real.** Sou o Magros, engenheiro de software em São Paulo.
> Cada skill autoral daqui foi testada no meu trabalho real antes de entrar —
> nada de conteúdo gerado em massa sem dono. Se uma skill te ajudar, apoia via
> Pix (chave no fim deste README) ou GitHub Sponsors.

Este repositório é uma **base do bundle ECC v2.2.0** ([Everything Claude Code](https://github.com/affaan-m/ECC), MIT) com um conjunto de **skills autorais** adicionadas por cima.

> **Primeira vez aqui?** Veja o [Guia de Instalação para Iniciantes](GUIA-INSTALACAO-INICIANTES.md) —
> passo a passo em linguagem simples, sem exigir experiência com tecnologia.
>
> A ideia central: a biblioteca funciona como um **"cérebro externo"** — procedimentos
> detalhados que permitem até a modelos de IA mais simples produzir trabalho de
> qualidade, com o conhecimento vivendo no seu computador.
>
> **Posicionamento:** isto não é uma coleção de prompts — é prompt tratado como
> produto de engenharia. Cada skill tem ciclo de vida (criação validada, eval A/B
> com rubrica, auditoria de peso-morto, versionamento e rollback), higiene
> automatizada (validadores de CI, manifestos, catálogo gerado) e prova de origem
> (cada acréscimo nasce de execução real ou fonte oficial validada, nunca de
> palpite). O efeito prático: o rigor mora nos procedimentos, não no modelo —
> dá para trocar o modelo sem trocar o padrão de qualidade.

## Catálogo

Access to 69 agents, 567 skills, and 94 legacy command shims.

| Feature | Claude Code | Cursor IDE | Codex CLI | OpenCode |
|---------|------------|------------|-----------|----------|
| Agents | PASS: 69 agents | Shared | Shared | 1 |
| Commands | PASS: 94 commands | Shared | Shared | 1 |
| Skills | PASS: 567 skills | Shared | Shared | 1 |

## Navegue por área

As 546 skills estão organizadas por área no [SKILL STUDIO](https://majinmagros.github.io/magros.ai-skills/) — use os chips de categoria para filtrar o catálogo (cada skill tem 1 área principal e, quando faz sentido, 1 secundária):

| Área | Skills |
|------|-------:|
| IA & Agentes | 116 |
| Qualidade & Refinamento | 101 |
| Automação & Produtividade | 57 |
| Negócios & Conteúdo | 57 |
| Back-end | 41 |
| Mídia & Criação | 37 |
| Front-end | 34 |
| Segurança | 30 |
| Dados & Pesquisa | 29 |
| DevOps & Infra | 25 |
| Design & UI | 18 |

O site também tem **Pacotes curados** — combos de 5 skills para um objetivo só: Front-end Moderno, Back-end Sólido, Design & UI e Refinamento & Qualidade.

## Conteúdo (atualizado em 2026-12-07)

- **567 `SKILL.md`** no total (contagem real de diretórios em `skills/`).
- **428** herdadas do upstream ECC v2.2.0.
- **139 autorais** (em português ou originais; lista curada em [`manifests/skills-autorais.json`](manifests/skills-autorais.json)):

### Autorais — núcleo

| Skill | O que faz |
|-------|-----------|
| `doctor` | Auditoria e enxugamento de "peso morto" em instruções/contexto de projetos, agentes e skills — remove conteúdo que modelos modernos não precisam mais, com fases read-only → diagnóstico → aprovação → rollback. |
| `engenharia-de-grafos` | Práticas de engenharia de grafos para agentes de IA. |
| `grills` | Stress-test adversarial de planos e implementações (casos extremos, concorrência, carga) antes de finalizar. |
| `score-loop` | Loop gerador-avaliador com nota mínima: gera em alto padrão, avalia contra rubrica, e refaz até atingir o corte. |

### Autorais — derivadas de análise de conteúdo (2026-08-11)

| Skill | O que faz | Módulo no manifest |
|-------|-----------|--------------------|
| `humanizar-texto` | Remove padrões de texto que denunciam IA (AI-slop): travessão abusivo, "inovador", trios perfeitos. Inclui o **mecanismo argue-list** (preserva voz e analogias do autor) e o **modo watermark-bypass** (para passar no EU AI Act art.50 / Synth ID com quebra sintática e variação lexical). | business-content |
| `analise-concorrentes` | Levanta o que concorrentes rodam AGORA (Meta Ads Library, landing pages, funis, hooks, ofertas) e vira relatório acionável. | business-content |
| `criar-campanha-visual` | Gera campanha visual (imagem/vídeo/site) com orçamento fechado, roteia o modelo mais barato entre fornecedores, usa referências de marca e registra histórico (posse dos arquivos). | business-content |
| `pesquisa-social` | Pesquisa sentimento/experiência real de usuários em plataformas sociais (meio-termo entre busca web e deep research); ranqueia por convergência. | research-apis |
| `workflows` | Guia de decisão da escada chat→skill→subagente→agent team→workflow, com controle de custo (escopo fechado, Haiku nos workers, monitoramento). | agentic-patterns |
| `routines` | Agenda sessões autônomas do seu agente de IA na nuvem (gatilho horário/webhook/GitHub), sem VPS nem computador ligado. Funciona com Claude Code, OpenCode, Codex e outros. | agentic-patterns |
| `graphify` | Transforma repositório grande/legado em grafo de conhecimento consultável; economiza tokens e responde como as coisas se conectam. | workflow-quality |
| `criar-skill` | Autoragem de skills: processo de 4 etapas, Skill Creator/Record a Skill, estrutura de 3 camadas, as 4 regras dos engenheiros da Anthropic. | workflow-quality |
| `automacao-deterministica` | Decide o que vira script (tarefa previsível A+B=C) vs o que fica na IA (criativo/raciocínio); com guardrails de manutenção e segurança. | operator-workflows |

### Autorais — fluxo spec-driven (derivadas do [spec-kit](https://github.com/github/spec-kit), 2026-08-13)

| Skill | O que faz | Módulo no manifest |
|-------|-----------|--------------------|
| `constituicao-projeto` | Cria/atualiza a constituição do projeto — princípios inegociáveis com versionamento semântico, Scope Guard e Sync Impact Report. | workflow-quality |
| `clarificar` | Interrogatório de ambiguidade do spec: até 5 perguntas dirigidas (uma por vez, com recomendação justificada), respostas gravadas de volta no documento. | workflow-quality |
| `checklist-requisitos` | "Unit tests for English": checklist que testa a qualidade dos requisitos (completude, clareza, consistência), não a implementação. Agente nunca marca [x]. | workflow-quality |
| `auditoria-artefatos` | Análise read-only de consistência entre spec/plano/tarefas: duplicações, ambiguidades, lacunas de cobertura, violações de constituição, com severidade. | workflow-quality |
| `convergencia` | Compara código atual com spec/plano/tarefas e anexa o trabalho restante como tarefas (append-only) até a implementação convergir. | workflow-quality |
| `triagem-ideias` | Pipeline go/kill para ideias cruas (intake→pesquisa→definição→formato→decisão) antes de investir em especificar/codar. | workflow-quality |
| `triagem-bug` | Avaliar→corrigir→provar com separação de papéis: reproduz e classifica antes de tocar no código, corrige causa-raiz, prova com execução. | workflow-quality |

### Autorais — leva YouTube (derivadas da coleta `coletar-oportunidades-youtube`, 2026-09-18)

| Skill | O que faz | Módulo no manifest |
|-------|-----------|--------------------|
| `defuddle-leitura-limpa` | Sanitiza página web para só o conteúdo relevante antes de entregar ao agente (remove chrome/ads/scripts), com medida de redução. | workflow-quality |
| `caveman-saida-enxuta` | Poda verbosidade de saída do modelo (preâmbulo, resumo repetido, oferta de ajuda); preserva fatos e define quando NÃO cortar. | workflow-quality |
| `swarm-readiness-gate` | Checklist go/no-go antes de rodar swarm (sandbox, DoD+bail-out, budget, referee/canônico, mailbox/locks, kill-switch). | agentic-patterns |
| `drive-screen-os-control` | Pilota o SO só com coding agent + CLI nativa (sem harness pesado): control-loop discover→screenshot→focus→act, triagem último-recurso. | agentic-patterns |
| `sast-gate-pr` | Gate SAST determinístico em workflow issue→PR: scanner via API como nó de script, iteração forçada até green, taxonomia CVE. | security |
| `claude5-prompt-rewrite` | Reescreve prompts/skills pré-Claude-5 (7 regras Fable/Opus 5 + apêndice Astra): goal+why+done, sem over-triggers/rituais, diff para aprovação. | agentic-patterns |
| `agentic-benchmark-top5` | Monta Top-5 pessoal de benchmarks (Terminal/Apex/Automation/Omniscience/Deep SWE) pelo triângulo performance/custo/velocidade. | optimization-workflows |
| `harness-arena-comparison` | Compara harnesses em arena third-party: battle-log, scoring cego por rubrica, leitura cautelosa de leaderboard, benchmark próprio. | optimization-workflows |
| `codebase-mapa-indexado` | Indexa o repo 1x e consulta o mapa (GPS + blast-radius) em vez de reler arquivos; atualização incremental. | workflow-quality |
| `funil-cro-watch` | Funcionário-IA que vigia funil/CRO todo dia: coleta, compara, diagnostica causa, atua com permissão ou escala a humano. | business-content |
| `youtube-packaging` | Embala vídeo final: 3 thumbs + 3 títulos para A/B, descrição com timestamps, página de links com pixels. | media-generation |
| `knowledge-work-proxy-eval` | Avalia agentes em pacotes banking/consulting/legal (prompts vagos + workspace + trajectory) como proxy do seu domínio. | optimization-workflows |
| `agent-misbehavior-controls` | Controles contra agente insider (sandbox por task, sem infra compartilhada gravável, auditoria de processo, tripwires, eval separado). | security |

### Autorais — leva YouTube rodada 2 (2026-09-18, +14 vídeos)

| Skill | O que faz | Módulo no manifest |
|-------|-----------|--------------------|
| `attention-architecture` | Supervisão N→1 durante-run: envelope de evidência, inbox de exceções, batching, escalation path, métrica N:1. | agentic-patterns |
| `mcp-local-bridge` | Ponte MCP local via STDIO: checklist de conexão, matriz de paths Win/WSL/Mac, extensão sem selo, read-skill-first. | framework-language |
| `design-in-repo` | Design versionado no repo (`.pen` JSON em `design/`, gitattributes binário, split lib/pages, nunca editar na mão). | framework-language |
| `design-code-drift-ci` | CI de drift designcódigo por PR: motor headless, relatório com evidência, AI review, gate vs warn. | framework-language |
| `meeting-brief-pre-read` | Brief before/during/after escaneável em 60s (who→why→action), choose-not-to-show, rubrica UX. | operator-workflows |
| `proposta-comercial-auto` | Transcrição→proposta via tabela de preços (conformidade, gate humano obrigatório) + follow-up D+3/D+7/D+14. | business-content |
| `repurpose-shorts-dm-funnel` | Long→shorts com funil keyword-DM: 1 keyword/corte, CTA em voz, gate de revisor, multi-conta. | media-generation |
| `claude-admin-model-governance` | Playbook de governança: defaults por role, entitlements, effort caps, custo-por-tarefa. | agentic-patterns |
| `support-agent-report-card` | QA de suporte: golden set 16+ (mystery+adversarial), policy versionada, rerun, relatório client-ready. | optimization-workflows |
| `system-one-judgment-triage` | Triagem barata (~100-200ms): bundle Choice/Score/Prob, negação explícita, other/unknown + human review. | workflow-quality |

### Autorais — leva YouTube rodada 3 (2026-09-18, +6 vídeos)

| Skill | O que faz | Módulo no manifest |
|-------|-----------|--------------------|
| `ugc-seedance-talking-head` | UGC talking-head fim-a-fim: trends → vibe-clone JSON → Seedance → demo sem rosto → 1 demo × N hooks → ledger $/s. | media-generation |
| `health-coach-wearables` | Coach de bem-estar via wearables (MCP + fallback manual): coleta semanal, análise simples, 1 mudança por vez, sem diagnóstico. | operator-workflows |
| `cartao-pontos-optimizer` | Otimizador PF de cartões: 2-6 faturas → gasto por categoria → 1 cartão por benefício → cancela/downgrade + plano 90d. | business-content |
| `linkedin-inbox-triage` | Triagem de inbox LinkedIn em 4 buckets, draft-first, segredo nunca vai ao bot, resposta com 1 comando. | social-distribution |
| `junior-seniorizado-playbook` | Hiring-readiness verificável: 5 movimentos, rubrica "sabe dizer se a IA fez tá certo?", projeto dono-real, filtro de empresas. | business-content |
| `claude-safety-monitoring-window` | Política da janela rolante de monitoramento (~30d): o que retém, por quê, checklist de aceite e revisão. | security |
| `claude-zero-retention-frontier` | ZDR + Frontier Safeguards: matriz de decisão, custódia BYOK no cloud do cliente, transição faseada. | security |

### Autorais — leva YouTube rodada 4 (2026-09-18, +7 vídeos + 4 enriches)

| Skill | O que faz | Módulo no manifest |
|-------|-----------|--------------------|
| `self-improvement-ladder` | Governança da escada B0–L5: banco de experiências, repair-procedures, gate estrutural≠efetivo, anti-benchmark-gaming. | agentic-patterns |

Enrichments cirúrgicos da rodada: `agent-misbehavior-controls` (+legibilidade emergente, +bateria RL-stress, +janela CoT), `eval-harness` (+Petri/paridade prodteste), `fusion-harness` (+coordenador evoluído).

### Autorais — leva YouTube rodada 5 (2026-09-18, +3 vídeos + 5 enriches)

| Skill | O que faz | Módulo no manifest |
|-------|-----------|--------------------|
| `codex-subscription-offload` | Exporta automação da subscription para código + scheduler externo: TDD local, idempotência, `.env` à mão, hosted proof test, 3 triggers. | agentic-patterns |

Enrichments da rodada: `automacao-deterministica` (+verify/cost-gate/idempotency), `rag-corporativo-seguro` (+team-brain: single-table, RLS no DB, contrato MCP), `goal` (+template provable, verifier loop, fan-out), `claude-model-router` (+matriz effort, regra de cache).

### Autorais — auditoria semanal 13–18/09 (falsos-negativos do filtro)

| Skill | O que faz | Módulo no manifest |
|-------|-----------|--------------------|
| `saas-to-vps-coolify` | Migra SaaS para VPS Coolify com conta feita: matriz de custo, catálogo app+DB+fila, sizing KVM validado, backup, quando NÃO migrar. | devops-infra |

Enrichments da auditoria: `agent-harness-construction` (+guides-vs-sensors, diagnóstico 3 camadas, AGENTS.md-índice), `claude-md-auditor` (+ponte índice/lookup), `grokbot-team-ops` (+receita AgentMail inbox-do-bot), `routines` (+cross-link AgentMail).

### Autorais — leva YouTube rodada 6 (2026-11-15, +2 vídeos analisados)

| Skill | O que faz | Módulo no manifest |
|-------|-----------|--------------------|
| `criar-skill` (enriquecida) | **+ Referência NotebookLM Skill Factory**: caderno Gemini Notebook com 5 guias oficiais + System Prompt customizado; Fast Research nativo; Template 3 pilares (Modelo Alvo + Objetivo + Input Runtime) → saída completa para `skills/<nome>/SKILL.md` ou painel nativo. Ver `references/notebooklm-skill-factory.md`. | workflow-quality |

**Oportunidades identificadas (pendentes de implementação):**
- `fable52-benchmark-runner` — Bateria automatizada Frontier Code/SWE, OS World, Chartography, Robo Dojo com relatório comparativo
- `computer-use-orchestrator` — Orquestra 1000+ sub-agentes Fable para tarefas massivas (formalização Lean, world-building 3D)
- `mythos-access-checker` — Verifica elegibilidade org para Mythos 5.2 + fallback para Fable
- `voice-assistant-hub-generator` — Gera hub de assistente de voz funcional (demo Anthropic)
- `security-overrefusal-tracker` — Monitora redução over-refusal (Cyber -60%, Bio -40%, geral -55%)

*9 vídeos pendentes por rate limit YouTube 429 — reprocessar quando cota resetar.*

### Autorais — leva YouTube rodada 7 (2026-11-20, +11 vídeos analisados)

| Skill | O que faz | Módulo no manifest |
|-------|-----------|--------------------|
| `agent-safety-guards` | Camadas de defesa para agentes LLM: validação de intenção na entrada, allowlist de ferramentas com menor privilégio, filtro de saída, gates de aprovação humana, kill switch + read-only-first. | security |
| `context-handoff-compact` | Preserva contexto crítico em sessões longas: compactação manual estratégica em fronteiras lógicas, artifact `handoff.md` (objetivo, feito, próximos, arquivos, decisões), awareness de cache 1h (retomar após expiração custa ~5x tokens). | workflow-quality |
| `fable-5-prompt-workflow` | Prompting otimizado para Fable 5.2/Opus 5: goal-over-steps (foco em definition of done), calibração de effort caps, remoção de slop/rituais obsoletos (preâmbulo, markdown ritual, constraints redundantes). | agentic-patterns |
| `video-editor-claude-code` | Automação fim-a-fim de edição de vídeo via Claude Code: transcrição local, corte/remoção de silêncio, revisão multimodal via OpenRouter (frames/áudio para glitches), packaging (thumbs, títulos, shorts). ~$3/vídeo. | media-generation |

### Redundância reconciliada (3 variantes PT mantidas)

As skills `prompt-builder`, `encontrar-skill` e `auditar-skills` têm equivalentes no bundle
(`prompt-optimizer`, `skill-scout`, `skill-stocktake`), mas foram **mantidas no repo como variantes
em português/enriquecidas** — não são duplicatas cruas:

| Skill (PT) | Equivalente no bundle | Motivo de manter |
|-----------|----------------------|------------------|
| `prompt-builder` | `prompt-optimizer` (pipeline de 6 fases, mapeado ao ecossistema ECC) | Adaptação em PT com ajustes por modelo/mídia |
| `encontrar-skill` | `skill-scout` (busca local/GitHub/web + vetting + ranking) | Fluxo de descoberta em PT, filtro por estrelas/instalações |
| `auditar-skills` | `skill-stocktake` (auditoria com quick/full scan e verdicts) | Scorecard 0–100 em PT, ranking pior→melhor |

## Estrutura

```
|-- agents/           # 69 specialized subagents for delegation
skills/          # todas as skills (428 ECC + 139 autorais; lista autorais em manifests/skills-autorais.json)
  doctor/                  # autoral
  engenharia-de-grafos/    # autoral
  grills/                  # autoral
  score-loop/              # autoral
  humanizar-texto/         # autoral
  analise-concorrentes/    # autoral
  criar-campanha-visual/   # autoral
  pesquisa-social/         # autoral
  workflows/               # autoral
  routines/                # autoral
  graphify/                # autoral
  criar-skill/             # autoral
  automacao-deterministica/# autoral
  constituicao-projeto/    # autoral (spec-driven)
  clarificar/              # autoral (spec-driven)
  checklist-requisitos/    # autoral (spec-driven)
  auditoria-artefatos/     # autoral (spec-driven)
  convergencia/            # autoral (spec-driven)
  triagem-ideias/          # autoral (spec-driven)
  triagem-bug/             # autoral (spec-driven)
  agent-safety-guards/     # autoral (rodada 7)
  context-handoff-compact/ # autoral (rodada 7)
  fable-5-prompt-workflow/ # autoral (rodada 7)
  video-editor-claude-code/# autoral (rodada 7)
scripts/         # ferramentas, incl. sync do upstream
manifests/       # install-modules.json (módulos de instalação)
.github/         # deploy-pages (GitHub Pages) + CODEOWNERS/dependabot do autor
```

## Proveniência das skills autorais novas

As **89 skills autorais** foram criadas/adaptadas a partir de:

- **Análise de vídeos YouTube** (coletor `coletar-oportunidades-youtube`): ~51 vídeos processados em 7 rodadas (2026-08 a 2026-11), cada rodada gerando skills + enrichments cirúrgicos
- **Experiência operacional direta**: SRE, engenharia de software, portfólios 3D, automações reais
- **Necessidades práticas do autor**: gaps identificados no uso diário do bundle ECC

Relatórios, scorecards e transcrições `.dedup.txt` ficam em diretório local fora deste repo.
Mapa transcrição→skill no `RELATORIO.md` (se existir).

## Manutenção / atualização das skills

### 1. Sync do upstream ECC

A parte ECC do bundle vem do upstream `affaan-m/ECC` (MIT). Para atualizar as skills herdadas:

```bash
# Adiciona o upstream (uma vez)
git remote add upstream https://github.com/affaan-m/ECC.git

# Sincroniza (fetch + merge) — veja scripts/sync-upstream.sh
./scripts/sync-upstream.sh
```

O script `sync-upstream.sh` faz `fetch` + `merge` do branch principal do upstream para o seu `master`.
Conflitos (ex.: se você editou uma skill que também mudou lá em cima) precisam ser resolvidos
manualmente — o git vai apontá-los. As suas **88 skills autorais** (ver `manifests/skills-autorais.json`)
não são tocadas pelo merge, pois não existem no upstream.

Recomendação: rode o sync após novas releases do ECC, e rode a skill `doctor` periodicamente para
remover peso morto acumulado.

### 2. Fluxo para adicionar skill autoral nova

1. **Redundância**: rode `skill-scout` (busca no bundle/GitHub antes de criar) — se existir
   equivalente, adapte o existente em vez de duplicar.
2. **Autoragem**: siga `criar-skill` (processo de 4 etapas + as 4 regras da Anthropic).
3. **Registrar**: adicione o caminho `skills/<nome>` ao módulo certo em `manifests/install-modules.json`
   (ex.: conteúdo → `business-content`, pesquisa → `research-apis`, orquestração → `agentic-patterns`,
   qualidade/auditoria → `workflow-quality`, automação → `operator-workflows`).
4. **Validar**: `node scripts/ci/validate-skills.js --strict` e
   `node scripts/ci/validate-install-manifests.js` (requer `npm install` no repo).
5. **Documentar**: atualize as tabelas deste README (total, autorais, módulo) — os números são
   gerados por `node scripts/ci/count-skills.js` (fonte única de verdade:
   `manifests/skills-autorais.json`).

### 3. Auditoria periódica

- `skill-stocktake` (no bundle): avalia as skills instaladas (Keep/Improve/Update/Retire/Merge).
- `auditar-skills` (skill autoral no repo): scorecard 0–100 com ranking pior→melhor.
- `validate-no-personal-paths.js`: CI que impede caminhos absolutos pessoais em docs/skills/commands/manifests.

## Autor

> Conteúdo pessoal — não representa o empregador nem reflete políticas de nenhuma instituição financeira.

**William Batista Gomes** — aka **magros Zapatero**

SRE e Engenheiro de Software. Constrói bibliotecas de skills de IA, portfólios 3D interativos e produz DJ sets sob o alias **Björk von Hohenheim**.

**Experiência:**
- **Class Runner** na ESL (English as Second Language).
- **Host/Manager/DJ** no Fiteiro Cultural.

- Portfólio: https://majinmagros.github.io/folio-2025/
- GitHub: https://github.com/majinmagros
- LinkedIn: https://www.linkedin.com/in/william-batista-gomes-601a2883/
- YouTube: https://www.youtube.com/channel/UC5sg6RpxRIWdaPtyI7bznjg
- X/Twitter: https://x.com/MagrosZapatero
- Instagram: https://www.instagram.com/magroszapatero/

Biografia completa em [`AUTHOR.md`](AUTHOR.md).

## Apoie

Este repositório é mantido de forma independente e voluntária. Se as skills te ajudam, considere apoiar o trabalho — **qualquer valor é bem-vindo** e ajuda a manter o projeto no ar.

- **Pix (chave aleatória):** `64ca5fb5-edcb-4e86-a95f-502d12f53a9d` — transfira de qualquer banco, com o valor que quiser. Aponte a câmera do app do banco para o QR Code abaixo.
- **Do exterior:** envie pela [Wise](https://wise.com) usando a chave Pix acima — o valor chega em reais na conta.
- **GitHub Sponsors:** [github.com/sponsors/majinmagros](https://github.com/sponsors/majinmagros) — doação única ou mensal.

<img src="assets/images/pix-qrcode.png" alt="QR Code Pix para doação" width="240">

## Licença

> Conteúdo pessoal de uso livre do autor. **Não representa o empregador.** Não use as skills com
> dados corporativos/internos da sua empresa.

- Conteúdo herdado do ECC: **MIT** (ver `LICENSE` — mantido do upstream `affaan-m/ECC`).
- Skills autorais (ver `manifests/skills-autorais.json`): MIT, salvo indicação em contrário.
