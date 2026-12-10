---
name: roteamento-modelos-gratuitos
description: Use when configuring or troubleshooting zero-cost AI model routing with opencode — using free-tier models (sufixo `-free` do OpenCode Zen, Nvidia API, Gemini free, contas gratuitas rotacionando), trocando de modelo quando a quota esgota, e rodando agentes 24/7 num VPS sem pagar Anthropic/OpenAI. Triggers on "rotear modelos grátis", "usar IA de graça", "zero token", "modelo -free", "OpenCode Zen", "rotacionar conta gratuita", "API gratuita", "rodar agente 24/7 de graça", "trocar modelo quando esgota", "$0 in tokens". Complements roteamento-modelos-baratos (custo-por-tarefa) — this one is about routing free-tier providers via opencode. Também cobre o setup confiável de agente gratuito (OpenCode + DeepSeek): as três rotas (Zen free, API própria, offline com Ollama), o primeiro job plan-then-build, o template de AGENTS.md e a regra de permissão de shell.
metadata:
  origin: ECC
---

# Skill: roteamento-modelos-gratuitos — modelos free no opencode com rotação

O opencode reúne **provedores e modelos de custo zero** via OpenCode Zen e APIs
gratuitas (Nvidia API, Gemini free-tier, contas gratuitas rotacionando) em um
único CLI. Com isso dá para rodar agentes 24/7 num VPS gastando ~R$0 em tokens.
Sem um router com failover automático, a rotação é **manual via `/models`**:
quando um modelo `-free` esgota a quota do dia, você troca para o próximo da
sua lista (ou aponta para um agregador local, seção CLI Proxy API).

**Importante**: "grátis" = tier free de cada provedor, com quotas diárias e
resets que variam. O custo real fica no VPS (e no tempo de manutenção da
rotação). Veja a tabela de erros/limites abaixo.

## Quando usar

- Você quer rodar o opencode (ou qualquer agente OpenAI-compatível) sem
  assinatura/créditos da Anthropic.
- Você tem várias contas/APIs gratuitas (OpenCode, Nvidia, Gemini, Groq, etc.)
  e quer trocar de modelo quando uma esgota.
- Você quer tarefas agênticas 24/7 num VPS barato (~R$50/mês) sem custo de tokens.
- Você está diagnosticando um "travamento" 429/402/404/410 em um modelo
  `-free`/provider — na maioria das vezes é quota esgotada, não bug.

Não use para: escolher modelo barato por qualidade/custo (isso é
`roteamento-modelos-baratos`); agendar rotinas (isso é `routines`);
automatizar tarefa determinística (isso é `automacao-deterministica`).

## Conceitos-chave

- **Modelo `-free`**: sufixo de custo zero no OpenCode Zen (ex.:
  `opencode/deepseek-v4.1-flash-free`). Liste com `/models` no CLI.
- **Rotação manual (fallback operacional)**: o opencode NÃO faz failover
  automático entre modelos; quando a quota esgota (429/limite diário), troque
  via `/models`. Para automação, use um agregador local (CLI Proxy API abaixo).
- **Rotação de contas**: `/connect` autentica provedores/contas (OpenCode Zen);
  conta gratuita adicional = quota diária adicional.
- **Erro invisível**: provedores podem devolver HTTP 200 com erro no corpo
  (ex.: qoder devolve `403 code 115` com 200) — não dispara troca automática;
  trate na mão deixando esse modelo por último na sua fila.

## Provedores gratuitos observados (estado 2026-08-13, verifique no presente)

| Provedor | Erro típico | Reset | Nota |
|---|---|---|---|
| `gemini/*` | 429 quota free-tier (20 req/dia/modelo) | ~27s–diário | bom fallback de curto prazo |
| `groq/*` | responde 200 em requests curtos | — | 400 formato em conversas longas (tool_calls) |
| `cbai/*` (codebuddy-intl) | 429 créditos | ~1min | aguenta sessões longas (tool_calls) |
| `kr/*` (kiro) | 402 limite mensal | mensal | — |
| `ollama/*` | 404/410 modelo aposentado | — | — |
| `nvidia/*` | 404 função não encontrada | — | — |
| `qd/lite` | 403 embutido (limite de agente) | ~2026-08-27 | erro invisível, manter por último |
| OpenCode free / outras contas | variável | variável | rotacione contas para estender a quota diária |

Nota Batch 16 (#48): Nvidia oferece API gratuita com 80+ modelos via
endpoint OpenAI-compatível — boa para experimentos sem custo de tokens.
Como todo free tier, confirme quota e modelos atuais no presente antes
de colocar na frente da fila.

## Passo a passo (setup + manutenção)

1. **Instale e autentique** o opencode (`npm install -g opencode-ai`) e rode `/connect` para entrar no OpenCode Zen — guia completo no `GUIA-OPENCODE.md`.
2. **Escolha o modelo free**: `/models` (ou `opencode models`) e selecione um modelo `-free` (ex.: `opencode/deepseek-v4.1-flash-free`).
3. **Quando a quota esgotar** (429/limite diário): troque via `/models` para outro `-free`; contas adicionais via `/connect` estendem a quota diária.
4. **Para roteamento automático**: aponte o opencode para um agregador local com load balancing (CLI Proxy API abaixo).

## OX Alpha free via OpenRouter (Batch 17g, #82)

Modelo stealth $0/$0 roteavel no Claude Code CLI via OpenRouter
(ANTHROPIC_BASE_URL + token; o desktop app forca first-party e nao
serve). Free = rate limits diarios; valide qualidade no seu loop antes
de operar — gratis que nao entrega e caro.

## CLI Proxy API (Batch 17f, #78)

Agregador local open source: expoe contas (Anti-Gravity/Gemini/Claude
free, Codex, Grok, Kimi, Gemini CLI) como endpoint unico OpenAI/Gemini/
Claude-compativel, com multi-account load balancing. Caso de uso: tirar
modelos presos em IDEs (ex: Opus 4.6 e Gemini 3.1 Pro do Anti-Gravity)
e usar no Claude Code/OpenCode/Cline via baseURL. Valide os termos de
cada provedor antes de usar.

## Exemplo

```text
429 no modelo -free -> não é travamento: quota do dia esgotou
Fix: troque para outro -free via /models (ex.: opencode/deepseek-v4.1-flash-free)
Agente 24/7 no VPS: modelo -free + contas via /connect rotacionando; custo = VPS
```

## Setup confiável de agente gratuito (OpenCode + DeepSeek)

Um agente gratuito tem três partes: as **mãos** (o app do agente —
aqui, o OpenCode, open source, licença MIT), o **cérebro** (o modelo —
aqui, DeepSeek) e a **casa** onde o cérebro mora (nuvem, computador de
outra pessoa ou a sua própria máquina). Essa escolha decide o seu
custo, a sua privacidade e a sua velocidade.

Fonte: Adjusted Films, "Free AI Agent, No Subscription: OpenCode +
DeepSeek Setup" (https://www.youtube.com/watch?v=OJQe50T-sW8).
O conteúdo abaixo vem da transcrição do vídeo — preços, limites e
nomes de modelo são **da época da gravação**; confirme no presente
antes de confiar neles.

### Tabela de decisão — as 3 rotas

| Rota | Como funciona | Custo | Privacidade | Velocidade |
|---|---|---|---|---|
| **1. Zen free** — DeepSeek V4.1 Flash Free | O OpenCode já traz uma lista de modelos; no model picker, escolha um com a palavra `free` (na época da gravação: `DeepSeek V4.1 Flash Free`). Sem cartão | US$ 0 | Dados vão para o provedor do modelo (veja o caveat de privacidade abaixo) | Rápida (nuvem) |
| **2. API própria DeepSeek (pay-as-you-go)** | Crie conta em `platform.deepseek.com`, adicione um saldo pequeno, crie uma API key em API keys, copie-a; no OpenCode, `/connect`, procure DeepSeek, cole a key; depois `/models` e escolha DeepSeek V4 Flash | Sem mensalidade; na época da gravação, off-peak ~US$ 0,15/1M tokens in e ~US$ 0,60/1M tokens out; **horário de pico custa o dobro**. Quando o saldo zera, simplesmente para | Mesma do provedor DeepSeek (abaixo) | Rápida (nuvem) |
| **3. Offline com Ollama + deepseek-r1:8b** | Instale o Ollama (grátis, open source; no Windows, baixe o setup e rode — sem precisar de admin) e rode `ollama run deepseek-r1:8b` no PowerShell. O download é de **5,2 GB**; o OpenCode encontra o Ollama sozinho — escolha o modelo local no picker | US$ 0 em tokens | Nada sai do seu computador | Mais lenta; modelos pequenos erram mais |

**Qual rota é a sua?** Só quer testar: rota 1, grátis e pronta em
poucos cliques. Usa todo dia: rota 2, paga só pelo trabalho, alguns
centavos por vez. Arquivos privados: rota 3, aceitando um cérebro mais
lento. Dá para trocar a qualquer momento no mesmo model picker — as
mãos continuam as mesmas, só o cérebro muda.

**Detalhes da rota 3 (offline) que o vídeo deixa explícitos:**

- O `deepseek-r1:8b` é um "aluno pequeno" do deepseek-r1, treinado
  sobre um modelo base menor. O r1 completo tem 671 bilhões de
  parâmetros e um download de 404 GB.
- Como guia aproximado, planeje **16 a 32 GB de memória**.
- **Suba o context length do Ollama**, porque o padrão é só **4.096
  tokens** — um agente precisa de mais espaço para pensar. A forma
  exata de subir esse limite **não aparece na transcrição — não
  verificado; confirme na documentação atual do Ollama**.

**Dois avisos honestos da rota 1 (free):** modelos gratuitos são
oferecidos enquanto durarem e a lista muda. E leia a nota de dados de
cada modelo: para o DeepSeek V4.1 Flash Free, o OpenCode dizia (na
época da gravação) que o provedor **não guarda seus dados nem treina
com eles** — para outros modelos free, seus dados podem ser usados
para melhorá-los.

### Caveat de privacidade DeepSeek (sensível ao tempo)

A política de privacidade da DeepSeek diz que **seus dados são
armazenados na China e o que você digita pode ser usado para treinar
os modelos dela**. Por isso: **mantenha seus segredos fora** — e trate
a nota de dados do modelo free no Zen (acima) como **sensível ao
tempo: confirme no presente** se o provedor continua não guardando nem
treinando com os dados.

**Chave de API é senha:** nunca cole a key num chat, num screenshot
ou num arquivo que você compartilha.

### Primeiro job: plan-then-build

Antes de mandar qualquer coisa, troque para o agente **Plan** com
**Shift+Tab**. O Plan pode ler e pensar, mas não edita seus arquivos.
Digite um **objetivo, não uma pergunta** — exemplo do vídeo:

```text
Sort these files into folders by year and show me the plan first.
```

Ele abre a pasta, lê todos os nomes de arquivo, encontra as datas e
escreve um plano (três pastas e qual arquivo vai para onde). **Leia o
plano.** Se estiver certo, pressione **Shift+Tab de novo** para o
agente **Build** e diga `go` — aí ele move os arquivos um por um e
reporta. Se algo der errado, digite `/undo`.

O padrão serve para qualquer primeiro job — renomear uma pasta de
fotos, transformar notas bagunçadas numa tabela limpa, corrigir uma
fórmula quebrada de planilha, construir uma página web pequena:
**planeje primeiro, depois construa. Sempre.**

### Template de AGENTS.md — as 3 regras

Na sua pasta, crie um arquivo `AGENTS.md` (no vídeo: `agents.md`) com
três linhas em palavras simples. O OpenCode lê esse arquivo toda vez:

```text
Explain every step in simple words.
Ask me before you delete or move any file.
Only work inside this folder.
```

### A regra de permissão mais importante — pedir aprovação para todo comando shell

Fora da caixa, o agente Build do OpenCode tem permissão para quase
tudo: editar arquivos, rodar comandos, até alcançar fora da pasta do
seu projeto — **sem precisar te perguntar antes**. O clique mais
importante de todo o setup é uma regra de permissão: abra o arquivo
de settings do OpenCode e configure para **pedir aprovação para todo
comando shell** ("for every shell command, ask"). Aí o agente para e
espera você — aprovar ou negar.

> **Não verificado:** a sintaxe exata dessa regra no arquivo de
> settings **não aparece na transcrição** — confirme no presente na
> documentação atual do OpenCode antes de aplicar.

### Disciplina de sandbox

- **Pasta de teste vazia primeiro:** antes mesmo de abrir o app, crie
  uma pasta nova e vazia (ex.: `agent test`), copie para dentro alguns
  arquivos — **cópias, nunca os originais**. Depois abra **essa
  pasta** no OpenCode. Nunca o computador inteiro.
- **Regras são palavras, não muros:** o `AGENTS.md` ajuda, mas não
  impede nada por si só. Para qualquer coisa arriscada, rode numa
  sandbox ou numa conta de usuário reserva.
- **Trate todo arquivo não escrito por você como não confiável:**
  texto oculto dentro dele pode tentar desviar o agente.

A pergunta que fecha o vídeo — e que vale guardar: um agente gratuito
faz trabalho de verdade, mas **quem confere o trabalho dele quando
você para de conferir?**
