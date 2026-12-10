---
name: opencode-agents
description: "Agentes do OpenCode 2.3 — Build vs Plan, subagents General e Explore, agentes customizados (reviewer, docs writer, test writer), regras de permissão (last match wins), um modelo por agente e subagents em background. Use quando for criar ou configurar um agente no OpenCode, decidir entre Build e Plan, delegar pesquisa a um subagent, travar permissões de um agente ou economizar com modelos baratos por agente. Triggers on \"agente do opencode\", \"opencode agent\", \"build vs plan\", \"subagent opencode\", \"criar agente opencode\", \"permissões do agente\", \"general e explore\", \"code reviewer opencode\", \"test writer opencode\". Non-trigger: plugins e extensões do Claude Code (use claude-code-plugin-builder) ou auditoria de segurança de config de agente (use agent-config-audit)."
---

# OpenCode Agents — Build, Plan, Subagents e Agentes Customizados

Um agente no OpenCode **não é uma IA diferente**. É o mesmo modelo com
uma descrição de trabalho diferente. Todo agente é feito de quatro
coisas: um **system prompt** (o que é o trabalho dele), um **modelo** (o
cérebro que ele usa), uma lista de **permissões** (o que ele pode e não
pode fazer) e um **modo** (primário ou subagent).

Fonte: How Lab Studio, "OpenCode Agents in 15 Minutes (Build, Plan,
Subagents, Custom Agents + Tips)", OpenCode 2.3
(`-6heP32b7eM`, https://www.youtube.com/watch?v=-6heP32b7eM).
Tudo aqui vale para o **OpenCode 2.3**. A versão 2 mudou muito a
configuração de agentes — se um post mostra chaves chamadas `prompt` ou
`tools`, ele descreve a versão 1.

## Quando usar

- Quando não souber se usa **Build** ou **Plan** para uma tarefa.
- Quando uma pesquisa é grande demais para o contexto da sessão principal
  e vale delegar a um subagent.
- Quando quiser criar um agente próprio (reviewer, docs writer, test
  writer) no projeto ou para todos os projetos.
- Quando um agente faz algo que não deveria (edita, roda shell, dá push)
  e precisa travar as permissões dele.
- Quando quiser economizar tokens dando um modelo barato ao agente de
  exploração e o modelo mais forte ao reviewer.
- Quando o agente customizado nunca é chamado pelo agente principal —
  quase sempre é problema de `description` vaga (ver § Erros comuns).

Não use para: extensões do Claude Code (skills, subagents, hooks e
plugins do Claude Code são outra coisa — veja
`claude-code-plugin-builder`), nem para auditar a segurança da
configuração de um agente (veja `agent-config-audit`).

## Conceitos centrais

### Primary vs subagent

| Modo | O que é |
|---|---|
| **Primary** | O agente com quem você fala. Fica sob a caixa de prompt; você alterna entre os primários. |
| **Subagent** | Um ajudante. O agente principal entrega uma tarefa, ele trabalha na **própria sessão** e devolve um relatório. |

Há também agentes escondidos trabalhando por trás: um escreve os
títulos das sessões, outro resume sessões longas quando o contexto
enche. Você nunca os escolhe — mas pode dar a eles um modelo mais
barato (ver § Modelos).

### Build vs Plan (os dois primários que já vêm prontos)

| Agente | Pode | Não pode |
|---|---|---|
| **Build** (padrão, azul) | Ler, **editar arquivos e rodar comandos**. É o agente que faz o trabalho. | — |
| **Plan** (rosa) | Ler e pesquisar o código. Comandos de shell ainda passam pelas suas permissões. | **Editar os arquivos do projeto.** |

Plan não é um programa diferente: é o mesmo agente com outro prompt e
permissões mais rígidas — o que significa que qualquer coisa que o Plan
faz, os seus agentes também podem fazer.

**Atalhos:** no app desktop, `Ctrl+.` alterna entre Build e Plan (ou
clique no nome do agente e escolha na lista). No terminal, `Shift+Tab`
percorre os agentes e `Ctrl+X` e depois `A` lista todos.

**Workflow que funciona:** Plan primeiro. Peça para achar a causa de um
bug e propor a correção. Leia o plano. Troque para Build e diga "pode
ir". O Build vê a conversa inteira, então segue o plano.

Para começar **toda** sessão em Plan, defina o agente padrão como Plan
no `opencode.json` (chave exata não mostrada no vídeo — **não
verificado, confirme no presente**). Sessões novas começam lá; as
existentes mantêm o agente que já tinham.

### Os dois subagents embutidos

| Subagent | Perfil | Bom para |
|---|---|---|
| **General** | Trabalhador de pesquisa e tarefas multi-passo. Acesso amplo a ferramentas, **mas não pode criar subagents próprios**. | Investigação longa, trabalho em várias etapas. |
| **Explore** | **Somente leitura.** Pesquisa e lê código — e até páginas web — mas nunca edita um arquivo. | "Onde isso é usado?", mapear onde algo é lido/escrito. |

**Por que delegar? Contexto.** Cada arquivo que o agente principal lê
enche a janela de contexto dele. Um subagent começa com um contexto
vazio, faz toda a escavação e devolve um relatório curto. A sessão
principal fica limpa e focada.

Desde a **2.3, subagents rodam em background**: o pai retoma o controle
na hora e o subagent avisa quando termina. Clique no cartão do subagent
para entrar na **child session** dele e ver tudo que ele pesquisou;
volte e o relatório está esperando no pai. Como rodam em background,
dá para lançar vários de uma vez — um Explore no front-end e outro nos
testes, em paralelo, enquanto você continua falando com o Build.

**Como chamar:** peça ao agente principal ("use o subagent explorer
para achar todo lugar que lê ou escreve local storage") ou digite `@` e
escolha o agente na lista, como se fosse um arquivo. Funciona no Plan
também — ótimo combo: o Plan manda o Explore mapear o código e escreve
o plano a partir de um relatório curto, em vez de 50 arquivos.

**O brief é seu trabalho.** O agente principal escreve o brief do
subagent, então diga claramente o que quer de volta: uma lista de
arquivos, um sim/não, ou um resumo curto.

**Custo:** um subagent é uma sessão inteira a mais — custa tokens
também. Para uma pergunta minúscula sobre um arquivo só, pergunte
direto ao agente principal. Subagents valem a pena quando a busca é
grande.

## Workflow — criar seus próprios agentes

### Passo 1. Onde vivem os arquivos

Um agente é só um arquivo Markdown. No projeto, crie
`.opencode/agents/` (com `s`) e dentro dele, por exemplo,
`reviewer.md`. Um arquivo por agente.

- **Em todos os projetos:** o mesmo arquivo em
  `~/.config/opencode/agents/` (pasta do usuário).
- **Subpastas agrupam:** um arquivo em `agents/team/reviewer.md` ganha
  o nome `team/reviewer`.
- **Ou em JSON:** dá para definir agentes no `opencode.json`, sob a
  chave `agents`. Mesmos campos, escritos como JSON.

Depois de criar ou editar, se o app já estava aberto, rode `/reload`.

### Passo 2. O frontmatter

No topo do `.md`, entre duas linhas de `---`, vai o frontmatter:

- **`description`** — o que o agente é **e quando usar**. Isso importa
  mais do que parece: o agente principal lê a descrição para decidir
  quando chamar o ajudante. Escreva como um anúncio de vaga ("use após
  mudanças de código para achar bugs"), não como um rótulo ("um
  revisor").
- **`mode`** — `subagent` (só ajudante), `primary` (aparece no seletor
  junto com Build e Plan) ou `all` (os dois).
- **`permissions`** — lista de regras (ver § Permissões).
- **`model`** — `provedor/modelo` (ver § Modelos).
- **`color`** — cor própria no seletor, como código hex de seis dígitos.
- **`steps`** — teto de quantos passos o agente pode dar; no último
  passo ele precisa parar e resumir.
- **`hidden`** — tira o agente das listas (não o bloqueia).
- **`disabled`** — remove o agente por completo, inclusive um embutido.
- **Reutilizar o nome de um embutido** (ex.: `plan`) altera aquele
  agente em vez de criar um novo.

Abaixo do frontmatter vai o system prompt, em palavras simples.

### Passo 3. Os três agentes do vídeo (copie e adapte)

**1. Code reviewer** — o primeiro que todo mundo deveria construir:

```markdown
---
description: Use after code changes to find bugs and review the current diff
mode: subagent
permissions:
  - edit: deny
  - shell: deny
---

Review the current changes. List the findings in order of severity
with the file and the line. Don't rewrite the code. Explain the
problem and suggest the fix.
```

Uso: "use o subagent reviewer para revisar minhas mudanças atuais".
Ele lê o diff e os arquivos ao redor e devolve o relatório. No exemplo
do vídeo: um bug real (o streak é calculado em UTC e reseta na
meia-noite errada) e duas notas menores — um segundo par de olhos em
~30 segundos.

**2. Docs writer** — agente primário, só toca Markdown:

```markdown
---
description: Writes and updates the documentation
mode: primary
color: "#7c3aed"
steps: 10
permissions:
  - edit: "*"
    effect: deny
  - edit: "*.md"
    effect: allow
---

Write for beginners, use short sentences and real examples, and
update the README whenever the code changes.
```

No vídeo, ao documentar a função de streak, ele decidiu que um
comentário em `streak.ts` ajudaria — e a edição foi negada por não ser
Markdown. Ele colocou a nota no README. A permissão fez o trabalho.

**3. Test writer** — modo `all`, edita só testes e roda só `npm test`:

```markdown
---
description: Writes and runs unit tests for a given file
mode: all
permissions:
  - edit: "*"
    effect: deny
  - edit: "*.test.ts"
    effect: allow
  - shell: ask
  - shell: "npm test"
    effect: allow
---

Write focused tests for the behavior, cover the edge cases, run
them, and never change the code under test. If you find a bug,
report it.
```

Uso (como primário): escolha test writer no seletor e digite "write
tests for `src/habits.ts`". Ele lê o arquivo, cria o teste e roda
`npm test` sem perguntar — porque exatamente isso foi permitido. No
vídeo: 6 testes novos, 5 passando; o que falhou revelou um bug real
(um hábito com nome vazio era salvo) e o agente **reportou o bug em
vez de mudar o código** para o teste passar.

> **Formato das regras acima:** o vídeo mostra as regras como
> ação/recurso/efeito, mas não exibe o YAML exato de cada campo
> (`effect:` etc.) na tela — o formato acima segue a estrutura descrita
> e precisa de confirmação no seu `opencode.json`/`.md` atual
> (**não verificado, confirme no presente**). A semântica (ordem,
> último match vence, `*` casa com barras) é a do vídeo.

### Passo 4. Faça o Build revisar o próprio trabalho

Adicione uma linha ao seu `AGENTS.md`:

```text
After every code change, use the reviewer subagent and fix anything serious.
```

Agora o Build revisa o próprio trabalho toda vez, sem você pedir.
(O vídeo diz "agents.md" — o arquivo de instruções do OpenCode é o
`AGENTS.md`; **não verificado, confirme no presente**.)

## Permissões — o coração de um bom agente

Cada regra tem três partes: uma **ação** (ex.: `edit`, `shell`,
`subagent`), um **recurso** (um caminho de arquivo ou um comando) e um
**efeito** (`allow`, `ask` ou `deny`).

**O OpenCode verifica as regras em ordem e a última que casa vence.**
Escreva a regra ampla primeiro e as exceções depois. Para `edit`, o
recurso é o caminho do arquivo e `*` casa com qualquer coisa,
**incluindo barras** — então `*.md` cobre todo Markdown em todas as
pastas.

```text
# Docs writer: nega tudo, depois libera só Markdown
edit  *      deny
edit  *.md   allow

# Shell: pode olhar à vontade, pergunta antes de qualquer outra coisa,
# e nunca dá push
shell *            ask
shell git status   allow
shell git diff     allow
shell git push     deny
```

**Regras do agente somam-se às globais.** As regras do agente são
adicionadas **depois** das suas regras globais — quando casam, as do
agente vencem, e as globais seguem cobrindo todo o resto.

**Controle quais subagents um agente pode lançar.** A ação se chama
`subagent`:

```text
subagent *         deny
subagent reviewer  allow
```

Esse agente só pode chamar o reviewer, nunca outro.

**Surpresa importante: um subagent usa as próprias permissões, não uma
cópia das do pai.** Um pai somente-leitura pode chamar um ajudante que
edita. Se isso te preocupa, negue subagents naquele agente ou trave o
ajudante também.

**Base sensata:** todo agente começa com tudo permitido, **exceto ler
arquivos `.env`, que pede confirmação primeiro** — para um segredo não
acabar num prompt por acidente (conforme o vídeo; **não verificado
contra a documentação atual**).

## Modelos — um por agente, para economizar

O modelo é escrito como `provedor/modelo`. Um modelo por agente é onde
se economiza de verdade:

- **Trabalho simples e somente-leitura** (explorar): um modelo pequeno,
  rápido e barato basta.
- **Reviewer:** use o seu modelo mais forte. Bugs são caros; tokens são
  baratos.
- Algumas variantes de modelo (ex.: um nível de thinking mais alto)
  são indicadas com `#` no fim: `modelo#high` (exemplo do vídeo).
- **Sem modelo definido**, um subagent usa o modelo da sessão que o
  chamou.
- Dá para trocar o modelo de um agente embutido: adicione uma entrada
  `explore` sob `agents` com um modelo barato e toda exploração fica
  mais barata. O mesmo vale para o agente escondido de títulos.

**Pegadinha da v1:** `temperature` e `top_p` dentro do agente **não
fazem mais nada**. Na v2, você os coloca numa variante de modelo e
aponta o agente para essa variante.

## 5 dicas que fazem diferença

1. **Escreva a `description` como um anúncio de vaga.** Diga *quando*
   usar o agente, não só o que ele é. "Use após mudanças de código
   para achar bugs" é chamado muito mais que "um revisor".
2. **Um trabalho por agente.** Um reviewer que também escreve testes e
   docs é só o Build com passos extras.
3. **Comece rígido, depois afrouxe.** Negue `edit` e `shell` primeiro e
   libere só o que o trabalho realmente precisa.
4. **Mantenha os agentes no projeto** (`.opencode/agents/`) e commite.
   O time inteiro ganha o mesmo reviewer e dá para ver como o prompt
   muda ao longo do tempo.
5. **Não escreva arquivos de agente do zero.** Peça ao Build: "crie um
   subagent reviewer em `.opencode/agents/` usando o formato da versão
   2". Depois leia o que ele escreveu e ajuste.

## Erros comuns (4, do vídeo)

1. **Chaves da v1.** `prompt`, `tools`, `max steps`, mapa de
   permissões, agente sem o `s`. Na v2 é `system`, `permissions` como
   lista, `steps` e `agents`. Não misture os dois formatos num agente.
2. **Achar que `hidden` é seguro.** `hidden` só tira o agente das
   listas. Para bloquear alguma coisa, escreva uma regra `deny`.
3. **Regras na ordem errada.** Coloque `allow` primeiro e `deny *` por
   último e o `deny` vence todas as vezes — porque o último match
   vence.
4. **Descrição vaga.** Se o agente principal nunca chama o seu
   subagent, a descrição é quase sempre o motivo.

## Anti-patterns

- Dar ao reviewer permissão de `edit` "só para ele corrigir na
  hora" — vira um segundo Build sem o contexto da conversa, e você
  perde o relatório.
- Um agente "faz-tudo" (revisa, testa, documenta) com permissões
  amplas — é o Build com outro nome e sem nenhuma das travas.
- Mandar o Explore de um arquivo só ou de uma pergunta trivial —
  você paga uma sessão extra para economizar uma leitura.
- `hidden: true` como controle de segurança — qualquer um ainda pode
  chamar o agente pelo nome.
- Copiar configuração de agente de post antigo sem checar a versão —
  chaves da v1 são silenciosamente ignoradas (ou pior) na v2.

## Best practices

- Comece com o trio do vídeo (reviewer, docs writer, test writer) e só
  crie o quarto agente quando um trabalho se repetir.
- Escreva o brief do subagent como se fosse um ticket: o que investigar,
  onde, e **o formato exato da resposta** (lista de arquivos, sim/não,
  resumo curto).
- Lance Explores em paralelo por área (front-end, testes, docs) em vez
  de um Explore gigante que varre tudo.
- Revise as permissões sempre que o agente "fizer algo estranho" — o
  problema quase sempre é uma regra na ordem errada, não o modelo.
- Versione os agentes do projeto no git; os pessoais ficam em
  `~/.config/opencode/agents/`.

## Pontos não verificados

- O formato YAML exato das regras de permissão nos arquivos `.md`
  (o vídeo descreve ação/recurso/efeito, sem exibir o YAML literal).
- A chave exata de "agente padrão" no `opencode.json`.
- O nome do arquivo de instruções (`AGENTS.md` vs `agents.md`).
- A regra base "ler `.env` pede confirmação" — conforme o vídeo, não
  conferida na documentação atual do OpenCode.

## Related skills

- `claude-code-plugin-builder` — o equivalente no Claude Code (skills,
  subagents, hooks e plugins); outro harness, outra mecânica
- `agent-config-audit` — auditoria de segurança da configuração do
  agente (hooks, segredos, permissões)
- `agent-guardrails` — defesa de runtime contra prompt injection e
  comportamento indevido do agente
- `agent-cost-optimization-batch` — economia de tokens/custo em agentes
- `claude-model-router` — roteamento de modelos por tarefa/complexidade
- `12-factor-agents` — princípios de design de agentes
- `team-agent-orchestration` — orquestração de vários agentes em equipe
