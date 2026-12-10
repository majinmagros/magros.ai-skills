---
name: n8n-mcp-server
description: "Construa um servidor MCP com n8n (MCP Server Trigger + Call n8n Workflow Tool) e um pipeline RAG com Supabase + OpenAI (ingestão de PDF, embeddings, busca semântica). Use quando quiser expor workflows n8n como tools MCP para ChatGPT/Claude, montar uma base de conhecimento com RAG sem escrever código, ou ligar um agente a dados do n8n. Triggers on \"mcp server n8n\", \"servidor mcp n8n\", \"n8n mcp server trigger\", \"rag n8n supabase\", \"rag com n8n\", \"mcp no n8n\". Non-trigger: orquestração de agentes e guardrails no n8n (use n8n-agentic-flows) ou servidor MCP em código (use mcp-server-patterns / mcp-server-python)."
---

# MCP Server com n8n + RAG com Supabase

Dois blocos desta skill, ambos do mesmo curso:

1. **Servidor MCP com n8n** — exponha workflows do n8n como tools MCP
   e consuma-as de fora (no curso, a partir do ChatGPT) sem abrir o
   n8n: listar tarefas, criar tarefa, resumir tarefas.
2. **Pipeline RAG com Supabase + OpenAI** — ingira PDFs numa base de
   conhecimento vetorial e responda perguntas com busca semântica em
   vez de busca por palavra-chave.

Fonte: Sangam Mukherjee, "n8n Full Course 2026 | AI Agents, MCP, RAG &
Automations" (`5SP8PnKqQ98`),
https://www.youtube.com/watch?v=5SP8PnKqQ98 — seção MCP server
(~1:24:35) e seção RAG/Supabase (~2:45:00).

> **Escopo e fidelidade:** o curso tem 3,5h; esta skill usa **só os
> trechos extraídos** das duas seções. O trecho de RAG termina no meio
> da configuração do text splitter (~2:59:59) — o workflow de
> **retrieval** é apenas nomeado ("dois workflows: ingestão e
> recuperação"), sem os passos mostrados. O **agente de suporte com
> memória** e a **newsletter automatizada**, mencionados no resumo do
> curso, **não aparecem nos trechos extraídos** e não são cobertos aqui
> — marque como **não verificado** se precisar deles e volte à
> transcrição completa antes de escrever qualquer passo. Nomes de nós,
> campos e valores abaixo seguem a transcrição; onde ela é ambígua,
> está marcado.

## Quando usar

- Expor um workflow n8n como tool MCP para um cliente de IA
  (ChatGPT, Claude) sem abrir o n8n.
- Dar a um agente acesso a dados que vivem nas tabelas do n8n
  (no curso: a tabela de tarefas do app "AnyTask").
- Montar RAG sem código: upload de PDF → chunks → embeddings →
  Supabase → resposta com contexto.
- Responder perguntas sobre documentos ("qual é a agenda da reunião
  semanal?", "qual o e-mail do Rahul Mehta?") com busca semântica.

Não use para: orquestração de agentes, guardrails e decisão
n8n vs Claude Code (isso é `n8n-agentic-flows` — esta skill constrói
**servidor** MCP, ele cobre MCP como **cliente**); servidor MCP em
código (isso é `mcp-server-patterns` para Node/TypeScript e
`mcp-server-python` para Python).

## Conceitos

### MCP: a ponte entre o app de IA e o sistema externo

MCP (Model Context Protocol) é um padrão aberto para aplicações de IA
(ChatGPT, Claude, Gemini e outros agentes) se conectarem a ferramentas,
bancos de dados e serviços externos. O LLM sozinho entende o pedido e
gera resposta, mas **não acessa seu banco privado nem executa ações nos
seus aplicativos** — o MCP é a forma padronizada de expor essas
capacidades.

Os papéis no fluxo do curso:

| Papel | O que é (no exemplo do curso) |
|---|---|
| **MCP host** | O app de IA — o ChatGPT |
| **MCP client** | O plugin/cliente que fala com o servidor n8n |
| **MCP server** | O servidor n8n, que expõe as tools |
| **Tools** | As capacidades expostas: listar, criar, resumir tarefas |
| **Sistema externo** | O n8n, que executa os workflows e lê as tabelas de dados |

Fluxo: usuário digita no ChatGPT → ChatGPT fala com o MCP client →
client fala com o MCP server do n8n → o servidor dispara o workflow
correspondente → o workflow lê a tabela de dados → o resultado volta
e o ChatGPT renderiza a resposta ao usuário.

### Um MCP, várias tools — uma tool, um propósito

Um servidor MCP pode ter **qualquer número de tools**, e cada tool
serve a **um propósito**. No exemplo do curso, o mesmo servidor expõe
`list_tasks`, `create_task` e `summarize_tasks`. O autor dá o exemplo
de um app de calendário: uma tool cria evento, outra lista os próximos,
outra reagenda, outra exclui, outra lista participantes. **Você decide
quantas tools o servidor tem, conforme a aplicação.**

### RAG: chunks, embeddings, vector store, busca semântica

| Conceito | O que é (conforme o curso) |
|---|---|
| **Chunks** | O PDF dividido em seções menores. Sem chunking, uma pergunta sobre "autenticação" traria o PDF inteiro (que também fala de deploy, banco, segurança); com chunks, só o trecho relevante é recuperado |
| **Text splitter** | O que divide o texto em chunks — no curso, o **Recursive Character Text Splitter** |
| **Embeddings** | Representação numérica de um texto **com significado semântico**. O modelo de embedding converte o texto num vetor (ex.: `[0.021, -0.045, 0.137, ...]`), e esses números permitem comparar textos matematicamente |
| **Busca semântica vs. por palavra-chave** | A busca tradicional casa palavras exatas; a busca por embeddings encontra informação **pelo significado**, não só pela palavra exata |
| **Vector database** | Onde os embeddings são guardados e buscados. No curso, o **Supabase** (o autor diz que outro vector DB também serve) |
| **Busca por similaridade vetorial** | A pergunta vira embedding com o **mesmo modelo** usado na ingestão; o Supabase compara esse embedding com os armazenados e devolve os chunks mais próximos |

O que fica guardado no vector store por chunk: `id`, `content` (o
trecho original), `metadata` (informações adicionais do documento) e
`embedding` (o vetor numérico).

### Dois workflows de RAG

O RAG do curso precisa de **dois workflows**: um de **ingestão**
(upload do PDF → chunks → embeddings → Supabase) e um de
**recuperação** (pergunta → busca vetorial → resposta do LLM). Os
trechos extraídos mostram a ingestão; o workflow de recuperação é só
nomeado — veja "O que os trechos não cobrem".

## Parte 1 — Servidor MCP com n8n

### Workflow 1 — O servidor MCP ("AIOS N8N server")

#### Passo 1 — MCP Server Trigger

Crie um workflow novo (no curso, chamado "AIOS N8N server") e adicione
como primeiro passo o nó **MCP Server Trigger**. Ele expõe as tools do
n8n como um endpoint de servidor MCP — sem o endpoint, nenhum sistema
de IA consegue se conectar.

O trigger mostra uma **test URL** e uma **production URL**. Na demo do
curso a autenticação fica em **none** ("para não complicar") — veja os
anti-patterns antes de repetir isso em produção.

#### Passo 2 — Tool 1: `list_tasks`

Adicione um nó **Call n8n Workflow Tool** (na transcrição, "call an
internal workflow tool" / "call N8N workflow tool") e configure:

- **Nome:** `list_tasks`
- **Descrição:** "Retrieve all the task from the AI OS task database
  including their current status and the details." (descrição do curso;
  adapte à sua tabela)
- **Source:** Database; **workflow:** o workflow "AI OS" (o que lê a
  tabela de tarefas)
- **Inputs:** nenhum — a tool não recebe parâmetros

#### Passo 3 — Tool 2: `create_single_task`

Outro nó Call n8n Workflow Tool:

- **Nome:** `create_single_task`
- **Descrição:** "Create a new task in the database using a title,
  status, and due date."
- **Workflow:** o workflow de criar tarefa
- **Inputs:** deixe o modelo decidir os parâmetros (título, status,
  data de vencimento) — é o ponto importante deste nó

#### Passo 4 — Tool 3: `summarize_tasks`

Outro nó Call n8n Workflow Tool:

- **Nome:** `summarize_tasks`
- **Descrição:** "Generate task summary."
- **Workflow:** o workflow de resumo de tarefas

#### Passo 5 — Tarefa de casa do curso: a tool `update`

O autor deixa como exercício criar a tool de **atualização** de tarefa
(`update_tasks`) seguindo o mesmo padrão das três acima.

#### Passo 6 — Publique o workflow

**Publique o workflow MCP antes de tentar conectar** — sem publicar,
a conexão não funciona. Copie a **production URL** do MCP Server
Trigger; é ela que vai para o cliente.

### Workflow 2 — Conectar no ChatGPT e testar

No ChatGPT, em plugins, adicione um **custom MCP server**:

1. Dê um nome (no curso: algo como "AnyTask workflow" / "central
   agent") e uma descrição.
2. Cole a production URL copiada do trigger.
3. Autenticação: **none** na demo do curso; marque "I understand" e
   crie como plugin.
4. Clique em **Connect** — a conexão deve aparecer como bem-sucedida.

> **Não verificado:** a transcrição descreve os cliques ("add custom
> MCP server", "I understand", "create as a plugin"), mas os nomes
> exatos dos campos e telas do ChatGPT mudam com frequência — confira
> no presente. O mesmo vale para outros clientes MCP (Claude, Gemini):
> o curso só demonstra o ChatGPT.

Teste no chat, como no curso:

```text
Você: create a new task where the title is "task added by GPT via MCP exposed",
      status is pending and due date is 2026-12-20
ChatGPT: [chama create_single_task; a tarefa aparece na tabela de dados do n8n]

Você: give me list of all the tasks
ChatGPT: [chama list_tasks; devolve as 8 tarefas — 3 completed, 5 pending]
```

O ponto do teste: a tarefa criada pelo ChatGPT aparece na tabela do
n8n, e a listagem reflete os dados reais — a ponte MCP está
funcionando de ponta a ponta.

## Parte 2 — RAG com Supabase + OpenAI

### Workflow 3 — Ingestão de documentos ("AI OS rag document ingestion")

#### Passo 1 — Form Trigger para upload do PDF

O primeiro nó é o **n8n Form Trigger** ("On n8n Form Submission"):

- **Form title:** "AI OS document upload"
- **Descrição:** "Upload a PDF document to add it to your AI knowledge base."
- **Respond:** "When the form is submitted" (não quando o workflow termina)
- **Elemento do formulário:** label `document`, tipo **File**, nome de
  campo customizado `document`, campo obrigatório

Depois do submit, o arquivo chega como **binário**: o nome da
propriedade binária é `document` — é esse nome que os próximos nós
usam. (Na tela do nó, aparece nome do arquivo, extensão e MIME type.)

#### Passo 2 — Crie a tabela no Supabase

Crie um projeto no Supabase (conta gratuita, segundo o curso) e crie a
tabela de vetores. O curso recomenda buscar no Google por
**"Supabase LangChain vector store schema GitHub"** e usar o schema de
integração Supabase + LangChain: extensão `vector`, tabela com `id`,
`content`, `metadata` e `embedding`, mais uma função de busca de
documentos. Copie o SQL, cole no **SQL Editor** do Supabase e rode —
uma tabela `documents` é criada com as colunas `id`, `content`,
`metadata` e `embedding`.

> **Não verificado:** a transcrição não traz o SQL literal. Busque o
> schema no repositório indicado no momento de executar — não copie um
> SQL de memória.

#### Passo 3 — Credenciais do Supabase

Em **Project Settings → API** do projeto Supabase, copie:

- a **chave secreta** (API key) — cole como credencial no n8n;
- a **API URL** (ex.: `https://<projeto>.supabase.co/rest/v1`) — use
  **só até `https://<projeto>.supabase.co`**, sem o sufixo `/rest/v1`,
  como host no n8n.

O autor do vídeo mostra as credenciais na tela e pede explicitamente
para **não usar as credenciais dele nem compartilhar as suas** — são
segredos de projeto pessoal.

#### Passo 4 — Nó Supabase Vector Store

Adicione o nó **Supabase Vector Store**, operação **Add documents to
vector store** (no curso, "insert documents"):

- **Credencial:** host (URL sem `/rest/v1`) + secret (API key) → Save
- **Table name:** `documents`
- **Query name:** `match_documents`
- **Não verificado:** a transcrição menciona um valor `200` junto à
  configuração da tabela, sem deixar claro o que ele é (limite? outro
  campo?). Não assuma — confira na tela do nó ao configurar.

#### Passo 5 — Embeddings OpenAI

Conecte ao nó de vector store o sub-nó de **Embeddings OpenAI**:

- **Modelo:** `text-embedding-3-small`
- **Credencial:** a mesma credencial OpenAI já usada no curso

#### Passo 6 — Default Data Loader

Conecte o sub-nó de documento — **Default Data Loader**:

- **Type of data:** Binary
- **Mode:** Load all input data
- **Data format:** o formato do arquivo enviado (PDF)
- **Split:** opção simples de dividir a cada 100 caracteres com 200 de
  overlap, **ou** custom — o curso opta por **custom** e segue para o
  text splitter dedicado

#### Passo 7 — Recursive Character Text Splitter

Conecte o **Recursive Character Text Splitter** ao data loader:

- **Chunk size:** `200` (valor mencionado no vídeo)
- **Chunk overlap:** o overlap faz o chunk seguinte carregar contexto
  do chunk anterior — é o que evita cortar uma ideia no meio
- **Não verificado:** o valor exato do overlap não fica claro na
  transcrição (o exemplo didático usa chunk 5 / overlap 2, que não é
  a configuração real). Ajuste chunk size e overlap ao seu documento
  e valide com um teste de recuperação.

#### Passo 8 — Teste a ingestão

Submeta o formulário com um PDF e confira no **Table Editor** do
Supabase se as linhas aparecem em `documents` (id, content, metadata,
embedding preenchidos). Se a tabela estiver vazia, o problema está
antes do vector store (formulário, propriedade binária `document` ou
credencial) — não no modelo de embedding.

### Workflow 4 — Recuperação (não coberto pelos trechos)

O curso afirma que são **dois workflows** (ingestão e recuperação) e
que a recuperação usa **pgvector** para a busca vetorial e um **LLM /
AI answering workflow** para gerar a resposta final. Os passos de
montagem (qual trigger, qual nó de busca, como o contexto vai para o
LLM) **não aparecem nos trechos extraídos** — não estão nesta skill.
Antes de montar o workflow de recuperação, volte à transcrição
completa do curso no trecho seguinte a ~2:59:59.

## Anti-patterns

- **Autenticação `none` no MCP Server Trigger em produção.** Na demo
  do curso é aceitável; com a URL pública e sem auth, qualquer um que
  tenha a URL chama suas tools — inclusive as que escrevem no banco.
- **Uma tool "faz tudo".** Cada tool serve a um propósito; `list`,
  `create` e `summarize` separados, como no curso. Tool genérica com
  flag de modo vira o "god node" que `n8n-agentic-flows` condena.
- **Não publicar o workflow MCP antes de conectar.** O trigger de
  teste não serve para o cliente externo — use a production URL do
  workflow publicado.
- **Compartilhar credenciais do Supabase / OpenAI.** O autor do curso
  alerta explicitamente: não use as credenciais mostradas no vídeo e
  não compartilhe as suas.
- **Ingerir o PDF inteiro sem chunking.** A pergunta sobre um tópico
  traria o documento todo como contexto — mais tokens, pior precisão.
- **Query e chunks com modelos de embedding diferentes.** A busca por
  similaridade só funciona se a pergunta for convertida com o **mesmo
  modelo** usado na ingestão (`text-embedding-3-small` no curso).
- **Assumir o valor `200` da configuração do Supabase.** A transcrição
  é ambígua ali — confira na tela do nó em vez de copiar o número.
- **Pular o teste de ingestão.** Se `documents` estiver vazia, o
  workflow de recuperação não tem o que buscar — valide a ingestão
  antes de montar a recuperação.

## Best practices

- **Descreva cada tool como se fosse para um estranho.** A descrição
  ("Retrieve all the task from the AI OS task database including their
  current status and the details") é o que o modelo lê para decidir
  quando chamar a tool — seja específico sobre fonte e retorno.
- **Deixe o modelo decidir os parâmetros de escrita.** Em
  `create_single_task`, os inputs (título, status, vencimento) são
  decididos pelo modelo a partir do pedido em linguagem natural.
- **Comece com tools de leitura.** `list_tasks` antes de
  `create_single_task`: valide a ponte MCP com uma operação segura
  antes de expor escrita.
- **Teste de ponta a ponta no cliente.** Criar pelo ChatGPT e ver a
  tarefa aparecer na tabela do n8n prova mais que qualquer teste
  isolado de nó.
- **Separe ingestão de recuperação.** Dois workflows, como no curso —
  re-ingerir não deve tocar na lógica de resposta, e vice-versa.
- **Overlap entre chunks.** Sem overlap, uma frase cortada na borda do
  chunk perde o contexto; com overlap, o chunk seguinte carrega o fim
  do anterior.
- **Guarde `content` junto com o vetor.** O embedding serve para
  buscar; o texto original é o que vai para o LLM responder.
- **Valide a recuperação com perguntas cujas respostas você conhece.**
  ("Qual é a agenda da reunião semanal?") — se o chunk certo não
  volta, ajuste chunk size/overlap antes de culpar o modelo.

## O que os trechos não cobrem

- **Workflow de recuperação do RAG** — nomeado, sem passos.
- **Agente de suporte com memória** e **newsletter automatizada** —
  mencionados no resumo do curso, fora dos trechos extraídos.
- **Preços e limites** — o curso diz que a conta Supabase usada é
  gratuita; nenhum preço, limite de plano ou custo de embedding é
  informado nos trechos. Confirme no presente antes de prometer custo.

## Related skills

- `n8n-agentic-flows` — orquestração de agentes no n8n, guardrails e
  MCP como **cliente**; esta skill é o **servidor** MCP com n8n + RAG,
  que ele não cobre
- `mcp-server-patterns` — servidor MCP em Node/TypeScript: tools,
  resources, prompts e transportes, para quando o n8n não bastar
- `mcp-server-python` — o mesmo servidor MCP, em Python com o SDK v2
- `rag-corporativo-seguro` — RAG em produção com foco em segurança e governança
- `notebooklm-claude-rag` — outra forma de RAG (NotebookLM + Claude)
  para comparar abordagens antes de escolher
- `automation-audit-ops` — audite os workflows n8n depois de prontos
- `agent-guardrails` — valide o output do agente/LLM antes de passar
  adiante (o guardrail que o fluxo de RAG também precisa)
