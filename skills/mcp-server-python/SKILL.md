---
name: mcp-server-python
description: "Crie um servidor MCP em Python com o SDK v2 (MCPServer) — setup com uv, tools com decorator, persistência em arquivo, a regra de nunca dar print em servidor stdio, teste com MCP Inspector e conexão no Claude Desktop e no Claude Code. Use quando quiser expor ferramentas Python a um cliente MCP, montar um primeiro servidor MCP, ou migrar um servidor FastMCP para o SDK v2. Triggers on \"mcp server python\", \"servidor mcp python\", \"mcp sdk v2\", \"MCPServer\", \"primeiro mcp server\", \"fastmcp virou mcpserver\". Non-trigger: servidor MCP em Node/TypeScript (use mcp-server-patterns) ou MCP via n8n sem código (use n8n-mcp-server)."
---

# MCP Server em Python — SDK v2 (MCPServer)

Um servidor MCP em Python cabe em ~20 linhas: tools são funções Python
normais com um decorator, os type hints viram o schema de entrada e a
docstring vira a descrição que o modelo lê. O exemplo desta skill é um
**servidor de notas** com duas tools — `add_note` (salva uma nota) e
`list_notes` (lista as notas salvas) — persistindo num arquivo de texto
simples, para a IA lembrar de coisas entre conversas.

Fonte: Vivek Naskar, "Build Your First MCP Server in 20 Lines of Python
(SDK v2) | MCP Made Simple Ep 3" (`WfNPNbjSp9U`),
https://www.youtube.com/watch?v=WfNPNbjSp9U

> **Sobre a fidelidade desta skill:** o vídeo mostra o fluxo completo
> (setup, código, teste, conexão), mas a transcrição não traz o código
> fonte literal na tela. Os trechos de código abaixo seguem a estrutura
> descrita no vídeo; nomes exatos de métodos do SDK v2 estão marcados
> como **não verificado** quando a transcrição não os soletra. Antes de
> rodar, confira os nomes na documentação instalada do SDK
> (`mcp-server-patterns` recomenda Context7 ou a doc oficial do MCP).

## Quando usar

- Criar o primeiro servidor MCP em Python do zero.
- Expor uma função Python (ler/escrever arquivo, consultar um banco,
  chamar uma API) como tool para Claude Desktop, Claude Code ou outro
  cliente MCP.
- Migrar um servidor que usava `FastMCP` (episódios anteriores da série)
  para o SDK v2.
- Testar uma tool nova rapidamente com o MCP Inspector antes de conectar
  a um cliente real.

Não use para: servidor MCP em Node/TypeScript (isso é
`mcp-server-patterns`); expor tools sem escrever código, via automação
visual (isso é `n8n-mcp-server`); ou publicar um servidor remoto —
esta skill cobre o transporte stdio local.

## Conceitos

### SDK v2: `FastMCP` virou `MCPServer`

O SDK oficial de Python está na versão 2. O `FastMCP` dos episódios
anteriores agora se chama `MCPServer` e é importado de `mcp.server`.
A ideia é a mesma, só o nome mudou — e tudo nesta skill usa a v2.

### Tools: função + decorator + type hints + docstring

Cada tool é uma função Python normal com um decorator. O contrato é:

| Parte do código | O que vira no MCP |
|---|---|
| Nome da função | Nome da tool (ex.: `add_note`) |
| Type hints dos parâmetros | Schema de entrada (o que o modelo precisa passar) |
| Docstring | Descrição que o modelo lê para decidir quando chamar a tool |
| Valor de retorno | Resposta que volta para o modelo |

### Transporte stdio

O servidor fala com o app de IA por **standard input/output (stdio)**.
É o transporte local padrão: o cliente (Claude Desktop, Claude Code)
lança o processo do servidor e conversa com ele pelo stdin/stdout.
Por isso existe a regra de ouro desta skill (veja "A regra do print").

### O que um servidor pode oferecer

Além de tools, um servidor MCP pode oferecer **resources** (dados
somente leitura) e **prompts** (templates reutilizáveis) — mas o vídeo
desta skill cobre só tools. O próximo episódio da série trata de
resources e prompts; esta skill não os cobre.

## Workflow

### Passo 1 — Setup com `uv`

O `uv` é um gerenciador de pacotes Python rápido. O fluxo do vídeo é:
criar o projeto, adicionar o SDK do MCP com suas ferramentas de linha
de comando e criar o arquivo `server.py` — é onde vai o código.

```bash
uv init notes-server
cd notes-server
uv add mcp
```

> **Não verificado:** a transcrição diz "crie um projeto, depois
> adicione o SDK do MCP com suas ferramentas de linha de comando", mas
> não soletra os comandos exatos do `uv`. Os comandos acima são o
> caminho padrão do `uv` — confirme no presente se o pacote do SDK
> precisa de extras de CLI (ex.: `mcp[cli]`).

Crie o arquivo `server.py` na raiz do projeto.

### Passo 2 — Escreva o servidor de notas

A estrutura, conforme descrita no vídeo:

```python
# server.py — servidor de notas MCP (SDK v2)
# Estrutura conforme o vídeo; nomes exatos de métodos do SDK
# marcados como "não verificado" — confira no SDK instalado.

from mcp.server import MCPServer  # não verificado: nome exato da importação

server = MCPServer(name="notes")  # não verificado: assinatura do construtor

NOTES_FILE = "notes.txt"


@server.tool()  # não verificado: nome exato do decorator
def add_note(note: str) -> str:
    """Save a note to the notes file."""
    with open(NOTES_FILE, "a", encoding="utf-8") as f:
        f.write(note + "\n")
    return f"Note saved: {note}"


@server.tool()  # não verificado: nome exato do decorator
def list_notes() -> str:
    """List all saved notes."""
    try:
        with open(NOTES_FILE, encoding="utf-8") as f:
            return f.read() or "No notes yet."
    except FileNotFoundError:
        return "No notes yet."


if __name__ == "__main__":
    server.run()  # não verificado: nome exato do método que inicia o stdio
```

O que o vídeo garante sobre esse código:

- `add_note` **anexa uma linha** ao arquivo; `list_notes` **lê o arquivo
  de volta**.
- As notas vivem num **arquivo de texto simples** na máquina — é isso
  que dá "memória" entre conversas.
- `run` inicia o servidor sobre **standard input/output**.

O que o vídeo **não** mostra na transcrição (não invente): o nome exato
do decorator de tool, a assinatura do construtor e o nome do método que
sobe o servidor. Se o SDK instalado divergir do esboço acima, siga o
SDK — e use `documentation-lookup` (Context7) para conferir a API
atual do `mcp` em Python.

### Passo 3 — A regra do print (leia antes de rodar)

**Nunca use `print` num servidor stdio.** O servidor fala com o app de
IA pelo standard output; um `print` escreve no mesmo canal e **corrompe
as mensagens** do protocolo. É o erro que pega quase todo mundo.

Se precisar de logs, use o módulo `logging` do Python — ele escreve no
**standard error** em vez do stdout:

```python
import logging

logger = logging.getLogger(__name__)
logger.info("Note saved")  # vai para stderr, não corrompe o protocolo
```

> **Não verificado:** o vídeo não mostra a configuração do `logging`
> (nível, handler). O ponto garantido é só este: log vai para stderr,
> nunca para stdout.

### Passo 4 — Teste com o MCP Inspector

Antes de conectar qualquer cliente, teste o servidor. Rode o MCP dev
com o seu arquivo — ele abre o MCP Inspector, uma página de teste no
navegador:

```bash
mcp dev server.py
```

> **Não verificado:** a transcrição diz "run MCP dev with your file",
> mas não soletra se o comando é `mcp dev`, `uv run mcp dev` ou outra
> forma. Confirme no presente com o SDK instalado.

Pré-requisito: **Node.js instalado**, porque o Inspector roda via NPX.

No Inspector você vê as duas tools, as descrições e os inputs. Teste o
fluxo completo: chame `add_note`, depois `list_notes`, e confira o
resultado. Só avance para a conexão quando os dois funcionarem aqui.

### Passo 5 — Conecte no Claude Desktop

Abra o arquivo de configuração do Claude Desktop e adicione o servidor
em `mcpServers`. O comando é o `uv`, e os argumentos apontam para a
pasta do projeto e para o arquivo. **Use o caminho completo** da pasta.

```json
{
  "mcpServers": {
    "notes": {
      "command": "uv",
      "args": [
        "--directory",
        "/caminho/completo/para/notes-server",
        "run",
        "server.py"
      ]
    }
  }
}
```

> **Não verificado:** a transcrição não mostra o JSON literal — só
> descreve que o comando é `uv` e os argumentos apontam para a pasta do
> projeto e o arquivo. O exemplo acima segue esse desenho; ajuste os
> argumentos à forma como o `uv` roda o seu projeto.

Dois cuidados do vídeo:

1. Se o Claude não encontrar o `uv`, coloque o **caminho completo do
   `uv`** no campo `command` também (ex.: o resultado de `which uv`).
2. **Reinicie o Claude Desktop** depois de editar a configuração.

### Passo 6 — Conecte no Claude Code

No Claude Code é um comando só: `claude mcp add`, um nome, dois traços
(`--`) e depois o comando que inicia o servidor:

```bash
claude mcp add notes -- uv --directory /caminho/completo/para/notes-server run server.py
```

> **Não verificado:** a transcrição descreve a forma do comando, mas
> não mostra os argumentos exatos do `uv` depois do `--`. Adapte ao
> comando que de fato inicia o seu servidor (o mesmo do passo 5).

### Passo 7 — Use

Peça em linguagem natural. No vídeo: "Save a note. Record episode 4
on Friday." O Claude encontra a tool `add_note`, **pede a sua
aprovação** e chama a tool. Depois, numa conversa nova, pergunte quais
notas você tem — ele chama `list_notes` e lê as notas de volta.

## Exemplo completo de sessão

```text
Você: Save a note. Record episode 4 on Friday.
Claude: [pede aprovação para chamar add_note com note="Record episode 4 on Friday"]
Claude: Note saved.

# ... numa conversa nova ...
Você: What notes do I have?
Claude: [chama list_notes]
Claude: You have 1 note: "Record episode 4 on Friday."
```

## Anti-patterns

- **`print()` no servidor stdio.** Escreve no mesmo canal do protocolo
  e corrompe as mensagens. Use `logging` (stderr).
- **Conectar o cliente antes de testar no Inspector.** Se a tool falha,
  você depura no escuro dentro do Claude. Teste `add_note` →
  `list_notes` no Inspector primeiro.
- **Caminho relativo na config do Claude Desktop.** O cliente pode
  lançar o servidor a partir de outro diretório de trabalho. Use o
  caminho completo da pasta do projeto — e do `uv`, se ele não for
  encontrado.
- **Esquecer de reiniciar o Claude Desktop** depois de editar a
  configuração: o servidor novo não aparece até o restart.
- **Docstring vaga ou ausente.** A docstring é a descrição que o modelo
  lê; sem ela, o modelo não sabe quando (ou se) chamar a tool.
- **Type hints ausentes.** Sem hints, não há schema de entrada — o
  modelo não sabe o que passar.
- **Usar `FastMCP` achando que ainda é o nome atual.** No SDK v2 o nome
  é `MCPServer`, importado de `mcp.server`. Código antigo com `FastMCP`
  precisa migrar.

## Best practices

- **Teste no Inspector antes de conectar.** É o ciclo curto de
  feedback: tool, descrição, input e resultado, tudo visível.
- **Uma tool, um propósito.** `add_note` salva, `list_notes` lista —
  nada de tool "faz tudo" com flag de modo.
- **Docstring como documentação do modelo:** escreva o que a tool faz,
  quando usá-la e o que cada parâmetro significa.
- **Type hints em todos os parâmetros** — é o schema, não decoração.
- **Persistência simples primeiro.** Um arquivo de texto basta para o
  primeiro servidor; banco de dados só quando o volume ou a
  concorrência exigirem.
- **Logs em stderr, sempre.** `logging` em vez de `print`, sem exceção,
  em qualquer servidor stdio.
- **Confira a API do SDK na versão instalada.** O SDK evolui e os nomes
  mudam (foi o que aconteceu de `FastMCP` para `MCPServer`). Use
  `documentation-lookup` / Context7 para a assinatura atual.
- **Aprovação humana ligada.** O cliente pede aprovação antes de chamar
  a tool — mantenha assim, principalmente em tools que escrevem dados.

## Related skills

- `mcp-server-patterns` — o equivalente desta skill em Node/TypeScript
  (tools, resources, prompts, stdio vs Streamable HTTP); leia-o para o
  panorama do protocolo e para decidir o transporte
- `python-patterns` — idiomas e convenções de Python para o código do servidor
- `python-testing` — testes para as funções das tools antes de expô-las
- `documentation-lookup` — confira a API atual do SDK Python do MCP via Context7
- `agent-config-audit` — audite a configuração do cliente (servidores MCP
  conectados, segredos) antes de expor o agente a um servidor novo
