---
name: claude-code-plugin-builder
description: "As quatro formas de estender o Claude Code — SKILL, SUBAGENT, HOOK e PLUGIN: o que cada uma adiciona, onde cada uma mora e a regra de decisão para escolher entre elas. Use quando quiser empacotar um setup inteiro para compartilhar, decidir se algo deve ser skill, subagent, hook ou plugin, ou entender como skills, subagents, hooks, comandos e MCP se combinam num plugin versionado. Triggers on \"plugin claude code\", \"criar plugin claude code\", \"skill vs subagent vs hook vs plugin\", \"empacotar skill\", \"marketplace claude code\", \"estender claude code\", \"plugin builder\". Non-trigger: Mods/middleware de eventos dentro do Claude Code (use claude-code-mods) ou auditoria de segurança de hooks e config (use agent-config-audit)."
---

# Claude Code Plugin Builder — Skill, Subagent, Hook e Plugin

O Claude Code tem **quatro compartimentos de extensão**. Mesmo motor,
quatro formas de estendê-lo — e cada uma adiciona um tipo diferente de
poder. Confundir os compartimentos é o erro mais comum: você escreve
uma skill quando precisava de um hook, ou um subagent quando precisava
de um plugin.

Fonte: The Stack Underflow, "Claude Code Extensions: Skills,
Subagents, Hooks, and Plugins"
(`LRBAIElEGRU`, https://www.youtube.com/watch?v=LRBAIElEGRU).
O vídeo é conceitual (~8 min): ele apresenta os quatro conceitos e a
regra de decisão, sem mergulhar na sintaxe de cada arquivo. Esta skill
foca na **decisão e na anatomia** — não inventa campos de manifesto nem
chaves de configuração.

> **Aviso de estabilidade (da própria descrição do vídeo):** os quatro
> conceitos são estáveis, mas **as chaves exatas de `settings.json`, a
> lista completa de eventos de hook e os campos exatos do manifesto do
> plugin mudam com o tempo**. Não copie campos de `plugin.json` ou
> `marketplace.json` de memória ou de post antigo: **confira as chaves
> atuais na documentação oficial do Claude Code
> (code.claude.com/docs)** antes de escrever qualquer arquivo de
> manifesto ou de settings. Onde esta skill não mostra um campo exato,
> é de propósito.

## Quando usar

- Quando você tem um setup que funciona (skills + subagents + hooks +
  comandos + MCP) e quer **compartilhar o setup inteiro** com o time ou
  com a comunidade.
- Quando não sabe se o que você precisa é uma skill, um subagent, um
  hook ou um plugin.
- Quando uma skill existe, mas o comportamento precisa valer **sempre**,
  sem depender do modelo decidir invocá-la.
- Quando uma tarefa suja o contexto principal e precisa de **isolamento
  e paralelismo**.
- Quando for publicar ou instalar uma extensão de terceiros e quiser
  saber o que exatamente ela pode instalar na sua máquina.

Não use para: Mods — middleware de eventos que roda **dentro** do
Claude Code como código carregado na sessão (isso é
`claude-code-mods`, outra coisa); nem para auditar hooks e configurações
que você não reconhece (isso é `agent-config-audit`).

## Os quatro compartimentos

| Compartimento | O que adiciona | Onde mora |
|---|---|---|
| **SKILL** | Know-how | `SKILL.md` |
| **SUBAGENT** | Isolamento + paralelismo | `.claude/agents/` |
| **HOOK** | Garantias determinísticas | `settings.json` |
| **PLUGIN** | Tudo acima, empacotado e versionado | Marketplace ou diretório local |

**"O tell é onde cada um mora":** SKILL → `SKILL.md`; SUBAGENT →
`.claude/agents/`; HOOK → `settings.json`; PLUGIN → marketplace ou
diretório local. Casas diferentes, poderes diferentes.

### 1. SKILL — adiciona know-how

Uma skill é um arquivo `SKILL.md` que declara nome, descrição,
instruções e recursos opcionais. É um **padrão aberto** (Agent Skills):
só Markdown no disco — e portátil além do Claude Code.

Quando surge uma tarefa que casa com a descrição, o Claude **puxa a
skill automaticamente**, sem você precisar pedir. Exemplo do vídeo:
aparece uma tarefa de processar PDF e o Claude carrega a skill de PDF
sozinho.

- **Força:** conhecimento reutilizável, ativação automática, portátil.
- **Limite:** é instrução, não garantia. O modelo pode ignorar, resumir
  errado ou simplesmente não invocar a skill. Se o comportamento precisa
  acontecer **toda vez**, isso não é uma skill — é um hook.

### 2. SUBAGENT — adiciona isolamento e paralelismo

Cada subagent nasce como uma **sessão própria, com seu próprio contexto
pequeno**. No vídeo, dois subagents rodam em paralelo: as buscas
barulhentas ficam isoladas neles e o contexto principal continua limpo.

O Claude Code já vem com subagents embutidos — **Explore, Plan e
general-purpose** (conforme o vídeo) — e os customizados vivem em
`.claude/agents/`.

- **Força:** contexto limpo, paralelismo real, cada subagent com sua
  própria janela de contexto.
- **Limite:** é uma sessão extra — custa tokens e latência. Para uma
  pergunta trivial, pergunte direto ao agente principal.

### 3. HOOK — adiciona garantias determinísticas

Hooks vivem em `settings.json` e cobrem o ciclo de vida da sessão.
Os eventos citados no vídeo: **PreToolUse, PostToolUse, SessionStart e
Stop**. (A lista completa de eventos muda com o tempo — confira na
documentação oficial; não assuma que esses quatro são todos.)

Um hook de `PreToolUse` pode barrar uma chamada de ferramenta **antes**
de ela acontecer. No exemplo do vídeo, uma chamada ruim é bloqueada
deterministicamente — o hook dispara **toda vez**, sem exceção. É isso
que o distingue de uma skill: **código, não vibes**. A garantia não
depende do modelo se lembrar ou concordar.

- **Força:** vale sempre; bloqueio determinístico; cobre o ciclo de
  vida inteiro da sessão.
- **Limite:** é código que roda na sua máquina a cada evento — um hook
  mal escrito trava o fluxo ou abre brecha. Hooks que você não
  reconhece são o primeiro item de uma auditoria (veja
  `agent-config-audit`).

### 4. PLUGIN — empacota tudo como unidade versionada

Um plugin é uma **caixa**: um único plugin pode agrupar uma skill, um
subagent, um hook, um slash command e um servidor MCP — tudo marcado
com uma versão, como `v1.2.0`. Instala-se a partir de um **marketplace**
ou de um **diretório local**.

- **Força:** o setup inteiro viaja junto, versionado e compartilhável.
  Quem instala recebe exatamente o mesmo conjunto.
- **Limite:** é um pacote — e um pacote pode carregar coisas que você
  não revisou (hooks, MCPs, comandos). Instale de fontes que você
  confia e revise o conteúdo antes (a auditoria de
  `agent-config-audit` vale aqui também).

## Regra de decisão

| Você precisa de... | Use |
|---|---|
| Know-how reutilizável, ativado quando relevante | **Skill** |
| Contexto limpo e/ou paralelismo | **Subagent** |
| Uma garantia que vale **sempre**, sem depender do modelo | **Hook** |
| Compartilhar o setup inteiro, versionado | **Plugin** |

Em uma frase: **know-how → skill; contexto limpo/paralelismo →
subagent; garantia que vale sempre → hook; compartilhar setup inteiro
→ plugin.**

## Workflow — do problema ao plugin

### Passo 1. Identifique a necessidade com a regra de decisão

Descreva o que você quer em uma frase e passe pela tabela acima.
Exemplos:

- "Sempre que eu abrir um PDF, quero o procedimento de extração" →
  **skill** (know-how, ativação automática).
- "Quero pesquisar três áreas do repo ao mesmo tempo sem sujar meu
  contexto" → **subagents** (isolamento + paralelismo).
- "Nunca, em hipótese alguma, o agente pode rodar `rm -rf` fora do
  projeto" → **hook** (garantia determinística, `PreToolUse`).
- "Quero que o time inteiro instale meu fluxo de revisão + hooks +
  comando de release com um comando só" → **plugin**.

Se a resposta for "mais de um", você provavelmente quer um plugin que
combine os compartimentos.

### Passo 2. Construa cada peça no lugar certo

| Peça | Onde criar | O que declarar |
|---|---|---|
| Skill | `SKILL.md` (na pasta da skill) | Nome, descrição (com gatilhos), instruções, recursos opcionais |
| Subagent | `.claude/agents/<nome>.md` | Papel, ferramentas permitidas, modelo, limites |
| Hook | `settings.json` | Evento (`PreToolUse`, `PostToolUse`, `SessionStart`, `Stop` — confira a lista atual na doc oficial), matcher, comando |
| Comando | Arquivo de comando do plugin | Nome, descrição, fluxo |

Escreva a **descrição da skill como um anúncio de vaga** (quando usar,
não só o que é): é ela que decide se o Claude vai puxar a skill
sozinho. E escreva o **hook como código**: se ele precisa de julgamento,
não é um hook — é uma skill.

### Passo 3. Empacote como plugin

Junte as peças num diretório de plugin: skills, subagents, hooks,
comandos e MCP — tudo com uma versão (ex.: `v1.2.0`). O manifesto do
plugin descreve o pacote e suas peças.

> **Não invente o manifesto.** Os campos exatos do manifesto do plugin
> (e do `marketplace.json`, se for publicar num marketplace) **mudam com
> o tempo** e não aparecem no vídeo. Antes de escrever qualquer campo,
> abra a documentação oficial do Claude Code (code.claude.com/docs) e
> copie a estrutura atual de lá. Um manifesto com campo inventado é o
> erro mais bobo — e o mais comum — na hora de publicar.

### Passo 4. Instale e teste

- **De um diretório local:** aponte o Claude Code para o diretório do
  plugin e verifique se cada peça aparece (skill listada, subagent
  disponível, hook disparando, comando respondendo).
- **De um marketplace:** instale a versão exata que você testou e
  confira o que foi instalado — liste skills, subagents, hooks e MCPs
  do plugin antes de usar num repo real.
- **Teste cada compartimento separadamente:** a skill é invocada
  sozinha? O subagent isola o contexto? O hook barra a chamada ruim
  **toda vez** (rode o caso ruim de propósito)? O plugin instala e
  desinstala limpo?

### Passo 5. Versione e compartilhe

Marque a versão (`v1.2.0` no exemplo do vídeo), anote o que mudou e
publique no marketplace ou compartilhe o diretório. Quem instala recebe
o conjunto inteiro — por isso cada nova versão merece o mesmo teste do
passo 4: um hook novo num plugin é uma mudança de comportamento para
todo mundo que atualiza.

## Exemplo — um plugin de revisão de código (anatomia, não sintaxe)

Um plugin `code-review` poderia agrupar:

- **Skill** `code-review`: o know-how — como revisar, ordem de
  severidade, o que reportar e o que nunca corrigir sozinho.
- **Subagent** `reviewer`: roda a revisão numa sessão própria, com
  contexto isolado, e devolve só os achados.
- **Hook** `PreToolUse`: barra qualquer tentativa do reviewer de editar
  arquivo — a garantia de que ele só lê, sempre.
- **Comando** `/review`: dispara o fluxo inteiro com um comando.
- **MCP** (opcional): um servidor que expõe o histórico de revisões.

Cada peça mora no seu lugar, cada uma faz o seu trabalho, e o plugin é
a caixa que faz o conjunto viajar junto. (Os nomes e a composição são
ilustrativos; os campos de manifesto e as chaves de `settings.json`
devem ser conferidos na documentação oficial.)

## Anti-patterns

- **Skill para o que é garantia.** Escrever uma skill dizendo "nunca
  rode X" e esperar que o modelo obedeça sempre — ele não vai. Garantia
  é hook.
- **Hook para o que é julgamento.** Um hook que tenta decidir se um
  código "está bom" é código frágil fingindo ser regra. Julgamento é
  skill ou subagent.
- **Subagent para pergunta trivial.** Uma sessão extra, com contexto
  próprio e custo de tokens, para algo que o agente principal responde
  numa leitura.
- **Plugin como atalho para não decidir.** Empacotar tudo num plugin
  sem saber qual peça faz o quê — quem instala herda a confusão, com
  hooks e MCPs inclusos.
- **Copiar manifesto de post antigo.** Campos de `plugin.json` /
  `marketplace.json` e chaves de `settings.json` mudam com o tempo; um
  campo inventado ou desatualizado quebra a instalação — ou pior,
  instala silenciosamente sem a peça que você achava que estava lá.
- **Instalar plugin sem listar o conteúdo.** Um plugin pode trazer
  hooks e servidores MCP que você nunca revisou. Liste antes de usar.

## Best practices

- Decida pelo **efeito que você quer** (know-how, isolamento, garantia,
  compartilhamento), não pelo formato que parece mais fácil de escrever.
- Uma peça, um trabalho: skill ensina, subagent isola, hook garante,
  plugin empacota. Peça que faz dois trabalhos é duas peças mal
  escritas.
- Escreva a descrição da skill com gatilhos ("quando X aparecer, use
  esta skill") — é ela que dispara a ativação automática.
- Teste o hook com o caso ruim de propósito: se ele não barra **todas**
  as vezes, não é uma garantia — é um enfeite.
- Versione o plugin e teste cada versão como se fosse a primeira
  instalação: quem atualiza recebe hooks novos sem pedir.
- Antes de publicar, confira a documentação oficial do Claude Code
  (code.claude.com/docs) para as chaves atuais de `settings.json`, a
  lista completa de eventos de hook e os campos do manifesto.

## Pontos não verificados

- As chaves exatas de `settings.json` para hooks, a lista completa de
  eventos de hook e os campos exatos do manifesto do plugin
  (`plugin.json` / `marketplace.json`) — o vídeo não os mostra e a
  descrição oficial alerta que mudam com o tempo. **Confira na
  documentação oficial (code.claude.com/docs) no momento de escrever.**
- Os nomes exatos dos subagents embutidos (Explore, Plan,
  general-purpose) são os citados no vídeo; a lista atual pode ter
  mudado.
- A estrutura de diretórios interna de um plugin e o formato do
  `marketplace.json` não aparecem no vídeo — não foram inventados aqui.

## Related skills

- `claude-code-mods` — Mods são middleware de eventos que rodam
  **dentro** do Claude Code (código carregado na sessão), não plugins:
  outro mecanismo de extensão, não confunda com este
- `criar-skill` — como escrever uma boa `SKILL.md` (processo de
  autoria, estrutura em camadas, validação)
- `hookify-rules` — regras de hook em Markdown (outra forma de
  expressar automações por evento)
- `agent-config-audit` — audite hooks, MCPs e configurações instaladas
  (inclusive as que um plugin trouxe) antes de confiar nelas
- `claude-managed-agents-patterns` — padrões de agentes gerenciados no
  Claude Code
- `skill-creator-methodology` — metodologia de criação de skills
- `book-to-skill` — transformar um livro/fonte em skill (outra origem
  de know-how)
