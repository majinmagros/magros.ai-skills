---
name: devin-ecosystem
description: "Ecossistema Devin (Cognition): Devin for Terminal (CLI local), Devin Cloud (VM na nuvem com handoff e PR automático), Devin Review (revisão de PR, incluindo o truque devinreview.com), playbooks, tarefas agendadas e integrações GitHub/Slack/Linear. Use quando o usuário pedir para usar Devin, rodar Devin no terminal, mandar uma tarefa para a nuvem, revisar um PR com Devin, criar playbook ou tarefa agendada, ou comparar Devin com Claude Code/Cursor/Copilot. Triggers on \"devin\", \"devin for terminal\", \"devin cloud\", \"devin review\", \"devinreview.com\", \"handoff devin\", \"playbook devin\", \"tarefa agendada devin\", \"revisar PR com devin\". Non-trigger: orquestração de agentes em geral sem Devin (use team-agent-orchestration ou sessoes-orquestradas) ou revisão de código local sem Devin (use code-reviewer)."
---

# Devin Ecosystem — Terminal, Cloud, Review e Automações

O Devin, da Cognition, é um engenheiro de software autônomo que roda
numa VM na nuvem, independente da sua máquina: você entrega a tarefa,
fecha o laptop e volta para um pull request pronto. A Cognition
adquiriu a Windsurf (segundo o vídeo, por US$ 250 milhões), então o
Devin deixou de ser um produto só e virou um ecossistema: agente de
terminal local, agente de nuvem, revisão de PR e integrações com
GitHub, Slack e Linear.

Fonte: Tech With Tim, "Devin AI Is the Future of Coding… Full
Tutorial" (`GFlFABWeqDc`, https://www.youtube.com/watch?v=GFlFABWeqDc).
Vídeo patrocinado pela Devin/Cognition — leve isso em conta ao pesar
as afirmações de desempenho. Preços e modelos citados são os do vídeo;
**confirme no presente** antes de decidir plano ou modelo.

## Quando usar

- Instalar, configurar e usar o Devin for Terminal num projeto local.
- Escolher modelo e modo de permissão (normal / accept edits / bypass)
  para uma tarefa.
- Retomar uma sessão anterior do terminal (`devin -c`, `devin -r`).
- Criar ou manter um `agents.md` com stack, contexto do produto e
  convenções do projeto.
- Delegar subagentes em paralelo no terminal (ex.: variações A/B).
- Fazer handoff de uma tarefa do terminal para a Devin Cloud e receber
  um PR no GitHub.
- Revisar um PR com o Devin Review — manual, automático via GitHub App
  ou pelo truque `devinreview.com`.
- Criar playbooks (prompts reutilizáveis) e tarefas agendadas (ex.:
  auditoria diária do código às 9h).
- Conectar Devin ao Slack ou ao Linear e atribuir issues ao Devin como
  se fosse um dev do time.

Não use para: orquestração de agentes em geral sem Devin (isso é
`team-agent-orchestration` / `sessoes-orquestradas`), revisão de código
local sem Devin (isso é `code-reviewer`), nem para trabalho em repo
sem Git quando o objetivo é handoff — o handoff exige repo Git.

## Os três produtos (e quando usar cada um)

| Produto | Onde roda | Quando usar |
|---|---|---|
| **Devin for Terminal** | Na sua máquina (CLI) | Codar localmente, iterar rápido, ver os arquivos no seu editor |
| **Devin Cloud** | VM própria na nuvem (`app.devin.ai`) | Tarefas longas, rodar em segundo plano, fechar o laptop, receber PR pronto |
| **Devin Review** | Sobre os PRs do GitHub | Revisar PR de qualquer pessoa (ou do próprio Devin), manual ou automático |

Regra prática do vídeo: terminal para o trabalho interativo do dia a
dia; nuvem para tarefas longas e para tudo que pode acontecer sem
você; Review em todo PR, como um revisor que nunca dorme.

## 1. Devin for Terminal — instalação e primeiros passos

### Instalação

O vídeo mostra o comando de instalação na tela para Mac/Linux e o
instalador para Windows na documentação oficial (link na descrição do
vídeo). **O comando exato não está transcrito aqui — copie-o da
descrição do vídeo ou da documentação oficial do Devin; não invente
um comando de instalação.**

Depois de instalar, crie uma conta gratuita no Devin e autentique-se
no terminal. Na primeira execução, conecte o GitHub: sem isso o Devin
não consegue ler repos nem criar PRs no handoff.

### Preços (conforme o vídeo — confirme no presente)

- Gratuito, com limites de uso menores.
- Pro: US$ 20/mês.
- Plano superior: US$ 200/mês.
- Teste gratuito de 14 dias do plano Pro (via link na descrição do
  vídeo). Não é preciso pagar para testar.

### Primeira sessão

```bash
# Entre na pasta do projeto e inicie o Devin
cd ~/projetos/meu-projeto
devin
```

Dentro da sessão, digite um prompt qualquer para testar — no vídeo,
um simples `hello` devolveu "Hello, I'm here to help you with your
software engineering tasks."

Para sair: `/exit` ou `Ctrl+C` duas vezes.

### Uso não interativo (scripts e automação)

```bash
# Passa o prompt direto na linha de comando e devolve a resposta
devin -p "Hello, world."

# Forma alternativa mostrada no vídeo
devin -- "Hello, world."
```

Útil para usar o Devin como uma "skill" dentro de um script ou para
automatizar uma chamada única.

### Trabalhe com um editor visual aberto

O vídeo recomenda rodar o Devin dentro do terminal de um editor/IDE
(Windsurf, VS Code, Cursor — qualquer um serve) para ver os arquivos
que ele cria e modifica. Abra a pasta do projeto no editor e use o
terminal embutido; o Devin trabalha dentro da pasta onde foi iniciado
e só tem acesso aos arquivos dali.

### Referenciar arquivos com `@`

```text
@<Tab>            # lista os arquivos do diretório atual
@index.html       # referencia o arquivo no prompt

Exemplo de prompt:
"@index.html Make this look cleaner and be orange theme"
```

O Devin lê o arquivo referenciado e aplica a mudança (pedindo
aprovação, conforme o modo de permissão).

## 2. Modos de permissão

O Devin pede aprovação antes de mudar coisas. Três modos, alternados
com `/mode` ou com `Shift+Tab` (cicla entre eles):

| Modo | Comportamento |
|---|---|
| `normal` (padrão) | Pede permissão para qualquer mudança: editar, criar, deletar, rodar comando, usar ferramenta |
| `accept edits` | Edita arquivos automaticamente; pede permissão para rodar comandos ou deletar algo |
| `bypass` ("yolo") | Faz tudo automaticamente, sem perguntar nada |

Atalhos mostrados no vídeo: `/mode` abre o seletor; `/yolo` vai
direto para o bypass; `/normal` volta ao normal; `Shift+Tab` cicla
entre os modos.

Recomendação do vídeo: comece em `normal` ou `accept edits`; use
`bypass` só quando confiar na tarefa e no escopo — ele não pergunta
antes de deletar nada.

## 3. Modelos

O modelo padrão é o **SWE 1.6**, modelo próprio da Cognition,
desenhado especificamente para engenharia de software (não é um LLM
de uso geral). Segundo a Cognition, no vídeo, ele corrige problemas
observados em modelos anteriores e em outros modelos: overthinking,
chamadas de ferramenta sequenciais em vez de paralelas, preferência
por comandos de shell em vez das próprias ferramentas e loops. A
Cognition afirma que o "raciocínio repetitivo" caiu de 34 para 1,8
(número do material da Cognition mostrado no vídeo, **não verificado
de forma independente**). Nos benchmarks mostrados no vídeo, o SWE 1.6
fica um pouco abaixo de Opus 4.6 e GPT-5.4, mas é extremamente rápido
e mais barato que os modelos de fronteira.

Trocar de modelo: `/model` abre a lista. Modelos listados no vídeo:
SWE 1.6 (variante `fast`, que consome mais da cota de uso), Opus 4.6,
Opus 4.7, GPT-5.5, Claude Haiku, Claude Sonnet, DeepSeek V4, GLM e um
modo `adaptive` (comportamento exato não explicado no vídeo — **não
verificado**). Ao escolher um modelo com raciocínio configurável, o
Devin pergunta o nível de thinking (ex.: `medium` é a sugestão do
vídeo para Opus).

Quando usar qual, segundo o vídeo: **SWE 1.6** para tarefas simples
ou de complexidade média, quando velocidade importa; **GPT-5.5 ou
Opus 4.6/4.7** para raciocínio avançado ou tarefas mais complexas;
**GLM ou outros** para tarefas com muito tool calling, conforme sua
familiaridade com cada modelo.

Sobre custo: os valores mostrados na tela do seletor de modelo são o
custo **contra a sua cota de uso**, não uma cobrança direta em
dinheiro — modelos mais caros consomem a cota mais rápido. A cota do
vídeo resetava em 20 horas e mostrava o percentual restante (ex.: 94%
restante). **Confirme no presente** como a cota funciona no seu plano.

## 4. Gerenciamento de sessões

Sessão nova é um recomeço: o Devin esquece o que foi conversado.
Modelos performam melhor no início da sessão e passam a esquecer e
alucinar quando a janela de contexto enche. Comandos: `/clear` limpa
o histórico (o Devin "esquece" tudo); `/new` tem o mesmo efeito.

Diferente de outras CLIs, o Devin **persiste as sessões
automaticamente** — basta pedir para voltar a uma anterior:

```bash
devin -c     # continua a última sessão
devin -r     # lista as sessões recentes para escolher uma
```

O rodapé da interface mostra o uso de contexto (tokens usados /
tamanho da janela, ex.: 2%). Perto de 80–90%, crie uma sessão nova
ou compacte com `/compact` (resume a sessão num texto curto e
continua a partir dele — ex.: de 90% para ~10%). Atenção: a
compactação reduz o contexto, mas o vídeo alerta que ela costuma
piorar o desempenho do modelo. Sessão nova limpa é preferível quando
a qualidade importa mais que a continuidade.

## 5. `agents.md` — contexto permanente do projeto

Um arquivo `agents.md` na raiz do diretório onde o Devin trabalha é
lido automaticamente em toda sessão, sem precisar mencionar o arquivo.
Coloque ali stack, informações do produto e convenções de código —
por exemplo: sempre usar React, sempre usar Tailwind, nunca chamar API
direto dentro de `useEffect`.

Peça ao próprio Devin para gerar o arquivo a partir do projeto:

```text
"Based on the project that you just created, create an agents.md file
that has the tech stack that we should use, a little bit of
information about the product, so we always have that relevant, and
then any coding conventions that we should keep. Keep it small,
minimal, clean, and easy."
```

Exemplo mínimo de `agents.md` (adapte ao seu projeto):

```markdown
# Agents — meu-projeto

## Stack
- React + Tailwind; TypeScript estrito
- Testes com Vitest; rode `npm test` antes de concluir

## Produto
- Landing page de um produto de pesca (isca para musky): seções de
  produto, avaliações e estatísticas

## Convenções
- Nunca chamar API direto dentro de `useEffect`
- Componentes pequenos, um arquivo por componente
- Não criar arquivos novos sem necessidade
```

O Devin também lê automaticamente regras de outros harnesses que
estiverem no projeto, como Cursor rules e arquivos de configuração do
Claude Code. **Não verificado** quais formatos exatos ele reconhece
além dos citados — confirme no presente se depender disso.

Para confirmar que o arquivo está sendo lido, numa sessão nova
pergunte o que ele sabe do projeto sem mandar ler nenhum arquivo; a
resposta deve vir do `agents.md`.

## 6. Subagentes no terminal (trabalho paralelo)

Subagentes são instâncias paralelas do Devin rodando tarefas ao mesmo
tempo. Caso do vídeo: criar três versões distintas da mesma landing
page para teste A/B, em vez de uma de cada vez.

Exemplo de prompt (adapte):

```text
"I would like you to create three different versions of this webpage.
We have the existing version, but I want two new versions. Use a
sub-agent to do this, and I want these versions to be distinct and
different so I can A/B test them later. Use different colors, themes,
layouts, styles, headlines. Give me different pages in my application
so I can view them all from the same app. Don't create three separate
apps, just three different pages."
```

Gerenciando subagentes (teclas mostradas no vídeo):

| Tecla | Efeito |
|---|---|
| `↓` (seta para baixo) | Abre a aba de subagentes |
| `F` ou `Enter` sobre um subagente | Traz o subagente para o primeiro plano (você vê tudo que ele faz e passa a guiá-lo) |
| `Esc` | Volta para a janela principal |
| `Ctrl+B` | Manda o subagente para o segundo plano (background) e volta a falar com o agente principal |
| `X` | Cancela o subagente |

Enquanto um subagente roda em background, você continua conversando
com o agente principal sobre outra coisa. No vídeo, os subagentes
rodaram tão rápido que terminaram antes da demonstração de
background — tarefas longas são o caso real de uso.

Outro exemplo do vídeo: três subagentes em paralelo, um para
refatorar cada versão da página, com código mais limpo e fácil de
entender.

## 7. Devin Cloud — handoff do terminal para a nuvem

O fluxo: você trabalha no terminal, entrega a tarefa e a nuvem
executa sozinha numa VM própria — puxa o repo, faz as mudanças e abre
o PR. Você pode fechar o computador no meio.

### Pré-requisitos

1. Conta no Devin (a mesma do terminal).
2. Estar dentro de um **repositório Git** — é requisito para o
   handoff funcionar.
3. GitHub conectado: em `app.devin.ai` → Settings → Connections →
   conecte o GitHub e as organizações que vai usar.
4. No terminal, dentro do repo, rode `devin setup` e conecte o
   provedor Git (opção local, a primeira mostrada) — autentica com a
   sua conta do GitHub já configurada na máquina. Se já estiver
   conectado, nada aparece.

### Fazendo o handoff

```text
/handoff
```

Depois do comando, descreva a tarefa em linguagem natural. Exemplo
do vídeo:

```text
"Hey, can you drastically improve the readme.md file, add some
running instructions, and some other information?"
```

O que acontece: o Devin cria uma sessão na nuvem, gira uma VM,
baixa o repo, executa a tarefa e abre um pull request no GitHub.
Com a seta para baixo você vê o "cloud agent" rodando (não é um
subagente local — é um agente na nuvem, com URL própria; `Ctrl+clique`
abre a sessão no navegador).

Você também pode iniciar tarefas direto em `app.devin.ai`, numa
janela de chat parecida com a CLI, ou conectar um repositório GitHub
por lá.

## 8. Devin Review — revisão de PR

O Devin Review analisa pull requests e comenta: severidade dos
problemas (bug crítico, problema de segurança, código depreciado),
sugestões de correção e perguntas. Três formas de acionar:

1. **Manual, na sessão da nuvem** — depois que o Devin cria um PR
   (ou em qualquer PR), use o botão Review na sessão.
2. **Automático** — na aba Review do Devin Cloud, instale o GitHub App
   no projeto; a revisão dispara sozinha em cada PR.
3. **O truque `devinreview.com`** — para revisar qualquer PR de um
   repo ao qual você tem acesso, sem instalar nada:

```text
# Pegue a URL do PR no GitHub e troque o domínio:
https://github.com/<org>/<repo>/pull/<n>
# vira:
https://devinreview.com/<org>/<repo>/pull/<n>
```

A página abre no Devin pronta para rodar a análise. No exemplo do
vídeo, a revisão sinalizou o uso de algo depreciado e ofereceu
correção automática com o Devin ("fix it with Devin") — além de
permitir perguntar ao Devin, marcar como resolvido ou aplicar a
correção. O vídeo não detalha o que o Review cobre além de bugs,
segurança e depreciações — **não assuma cobertura de outros tipos de
problema sem verificar**.

## 9. Ambiente da nuvem — secrets, knowledge, playbooks

Em `app.devin.ai` → Environment, você configura o que a VM da nuvem
precisa para trabalhar em repos avançados: **snapshots / blueprints**
(estado base da máquina — o vídeo cita, sem detalhar; **não
verificado**), **repositories** (repos já configurados na máquina),
**knowledge** (informação embutida no contexto — system knowledge,
built-in knowledge — funciona como um `agents.md` da nuvem),
**secrets** (variáveis de ambiente e credenciais de serviços) e
**playbooks** (veja § 10).

Secrets nunca vão no prompt nem no código: cadastre-os em
Environment → Secrets e referencie-os por variável de ambiente.

## 10. Playbooks — prompts reutilizáveis

Um playbook é um **system prompt customizado para uma tarefa
repetida**. Exemplo do vídeo: várias sessões do Devin que integram a
mesma biblioteca de terceiros em partes diferentes da aplicação —
cada sessão usa o mesmo playbook em vez de reescrever o prompt.

Playbooks são compartilháveis e reutilizáveis em todo o time: crie
uma vez, dispare em qualquer handoff ou tarefa agendada. Pense neles
como uma skill/manual de procedimento dentro do Devin — o equivalente
do `agents.md`, mas para um procedimento, não para um projeto.

## 11. Tarefas agendadas (scheduled tasks)

Agende um prompt para rodar sozinho, com recorrência. Exemplo do
vídeo: auditar o código todo dia de manhã às 9h. Como montar: crie
(ou escolha) um playbook com o prompt da tarefa, crie a tarefa
agendada conectada a esse playbook, escolha o(s) repo(s) — um
específico ou todos os seus — e defina a recorrência. O Devin executa
a tarefa — análise, criação de PR, o que o prompt mandar — sem
ninguém pedir na hora.

## 12. Integrações — Slack, Linear, Jira, Teams

Em `app.devin.ai` → Organization → Connections, conecte Slack e
Linear (Jira e Microsoft Teams também aparecem como opções; o vídeo
não demonstra Jira/Teams — **não verificado** o comportamento deles).

### Slack

Instale o app do Devin no workspace. Depois, marque o Devin numa
conversa e peça: criar um PR, revisar algo, explicar o que está
acontecendo no código. Ele participa da conversa como um membro do
time.

### Linear

Conecte com poucos cliques (o vídeo conectou à conta do autor).
Depois, dentro de um issue no Linear, **atribua o issue ao Devin** —
ele passa a trabalhar nele como um desenvolvedor júnior do time: move
o issue de backlog para in progress (via MCP server do Linear — ele
mesmo atualiza o status, sem você mexer), cria um plano do que vai
fazer e **espera sua aprovação** ("I'm ready to implement this when
you give me the go-ahead"). Você responde "Go ahead" e ele
implementa. Você pode clicar na sessão ao vivo para ver tudo que ele
está fazendo. O ponto do vídeo: Slack, Linear, GitHub e handoff
disparam a mesma sessão na nuvem, só muda o ponto de entrada.

## Workflow recomendado (do vídeo)

1. **Comece no terminal** — itere rápido, com `agents.md` e modo
   `accept edits`, modelo SWE 1.6 para tarefas simples/médias.
2. **Paralelize com subagentes** — variações, refactors independentes,
   explorações em paralelo.
3. **Handoff para a nuvem** — tarefas longas ou que podem rodar sem
   você; receba o PR no GitHub.
4. **Review em todo PR** — automático via GitHub App ou manual via
   `devinreview.com`.
5. **Automatize o repetido** — playbook + tarefa agendada (auditoria
   diária, por exemplo).
6. **Traga o time** — issues do Linear atribuídos ao Devin, Devin no
   Slack.

## Anti-patterns

- **Iniciar o Devin fora da pasta do projeto** — ele só enxerga os
  arquivos do diretório onde foi iniciado. Entre na pasta certa antes
  de rodar `devin`.
- **Usar `bypass` ("yolo") por padrão** — ele edita, deleta e roda
  comandos sem perguntar. Use só em tarefa e escopo confiáveis.
- **Tentar handoff fora de um repo Git** — o handoff exige Git; sem
  repo, não há o que a nuvem puxar.
- **Fazer handoff sem GitHub conectado** — a nuvem não consegue ler
  o repo nem abrir o PR.
- **Reabrir sessão esperando memória** — `devin` puro sempre começa
  do zero. Para continuar, use `devin -c` ou `devin -r`.
- **Deixar a sessão encher o contexto** — perto de 80–90%, a
  qualidade cai (esquecimentos, alucinações). Crie sessão nova em vez
  de insistir; compactação é paliativo, não cura.
- **Confiar no modelo caro sem olhar a cota** — modelos de fronteira
  consomem a cota muito mais rápido; o preço na tela é custo contra a
  cota, não cobrança direta.
- **Colocar segredo no prompt ou no código** — use Environment →
  Secrets na nuvem; no terminal, variável de ambiente.
- **Pedir revisão ao Devin do próprio PR sem olhar** — o Review
  aponta problemas, mas a decisão de aplicar a correção é sua; no
  exemplo do vídeo o autor recusou aplicar a correção num PR antigo
  justamente para não mexer no que não precisava.

## Best practices

- Mantenha um `agents.md` pequeno, mínimo e limpo por projeto: stack,
  contexto do produto, convenções. É o que sobrevive entre sessões.
- Comece sessões novas com frequência: modelos performam melhor no
  início; sessão longa e cheia de contexto é onde a qualidade cai.
- Troque de modelo por tarefa: SWE 1.6 (rápido e barato) para o
  simples/médio; GPT-5.5 ou Opus 4.6/4.7 para raciocínio avançado.
- Use subagentes para trabalho paralelo real (variações A/B,
  refactors independentes), não para tarefas dependentes entre si.
- Para tarefas longas, prefira a nuvem: handoff, feche o laptop e
  revise o PR depois.
- Padronize o repetido em playbooks e agende o recorrente (auditoria
  diária é o exemplo do vídeo).
- Trate o Devin no Linear como um dev júnior: issue bem descrito,
  plano revisado por você antes do "go ahead".
- Instale o GitHub App do Devin Review para revisão automática em
  todo PR — e use `devinreview.com` para revisar PRs avulsos sem
  instalar nada.
- Rode o Devin dentro do terminal do seu editor para ver os arquivos
  sendo criados e modificados em tempo real.

## Related skills

- `sessoes-orquestradas` — orquestração de sessões e multi-agente em
  geral; menciona Devin Fusion apenas como referência de custo, não
  cobre o ecossistema Devin
- `team-agent-orchestration` — orquestração de times de agentes
  (squads, Kanban, condutores); Devin aparece só como um dos agentes
  possíveis
- `github-ops` — operações de GitHub (repos, PRs, issues) fora do
  Devin
- `git-workflow` — fluxo de trabalho com Git e branches
- `codex-subscription-offload` — outro agente de codificação por
  assinatura (Codex) usado como offload
- `claude-devfleet` — frota de agentes Claude Code em paralelo
- `software-factory-orchestrator` — orquestração de fábrica de
  software com múltiplos agentes
- `continuous-agent-loop` — loops autônomos de agentes
- `finops-tokens-ia` — controle de custo de tokens e cotas de IA
