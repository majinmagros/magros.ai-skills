---
name: clone-digital-claude-code
description: "Construa um clone digital pessoal no Claude Code com arquivos .md (identidade, ética, voz, propósitos) alimentados pelo seu próprio conteúdo — posts, vídeos, livros — e mature-o com retroalimentação diária. Use quando quiser que a IA escreva roteiros, estratégias e textos exatamente como você fala, sem depender de plataforma fechada. Triggers on \"clone digital\", \"clonar minha voz\", \"IA que escreve como eu\", \"clone no Claude Code\", \"arquivos .md de identidade\". Non-trigger: assistente pessoal genérico (use muse-assistente-pessoal) ou persona para OpenClaw (use openclaw-persona-forge)."
---

# Clone Digital no Claude Code — A IA Que Escreve Como Você

Um clone digital não é um chatbot com o seu nome. É um conjunto de
arquivos `.md` que externaliza quem você é — identidade, ética, moral,
propósitos de vida, jeito de falar — e que o Claude Code lê toda vez que
trabalha para você. O resultado: roteiros, estratégias e textos que saem
"exatamente como você fala", sem você precisar reescrever.

Fonte: Karine Lago em "SACANI RESPONDE: A IA JÁ ESTÁ FORA DO
CONTROLE HUMANO?" (Além da Ciência #22, `T7eak9hogNs`, 2026-06-22).
Ela construiu o clone dela no Claude Code: criado numa tarde, maturado
com retroalimentação diária por ~3 meses até a qualidade ficar boa.
A barreira não é técnica — é a quantidade de dados que você consegue
externalizar sobre si mesmo.

**Princípio central:** o clone só é tão bom quanto o material que você
dá a ele. Sem conteúdo seu de verdade (posts, vídeos, livros, decisões
documentadas), ele vira um genérico educado com o seu nome em cima.

## Quando usar

- Você produz conteúdo (roteiros, posts, estratégias) e quer que a IA
  escreva no seu tom, sem você revisar cada frase.
- Você quer delegar a primeira versão de qualquer texto seu — e ficar só
  com o refinamento.
- Você tem material próprio acumulado (posts, vídeos, livros, áudios
  transcritos) para alimentar o clone.
- Você quer o clone sob o seu controle (arquivos seus, no seu repo), não
  preso a uma plataforma que decide por você.

Não use para: assistente pessoal de tarefas do dia a dia (pedidos,
agenda, monitoramento — isso é `muse-assistente-pessoal`); persona
para o harness OpenClaw (isso é `openclaw-persona-forge`); nem para
fingir que outra pessoa escreveu algo que ela não escreveu — clone
é para o seu próprio material, com a sua autoria declarada.

## Os 4 arquivos do clone

Crie um diretório só do clone (ex.: `clone/` no seu projeto) com estes
arquivos. O Claude Code lê `.md` do projeto automaticamente — o clone
vive onde o trabalho acontece.

| Arquivo | O que vai dentro | Exemplo |
|---|---|---|
| `soul.md` | Identidade: quem você é, o que defende, o que nunca diria | "Sou publicitária, não programadora. Falo direto, sem jargão. Nunca prometo o que não testei." |
| `ethics.md` | Ética e moral: limites que o clone nunca cruza | "Nunca inventar dado ou fonte. Nunca escrever em nome de outra pessoa. Dizer 'não sei' quando não sabe." |
| `voice.md` | Voz: ritmo, vocabulário, bordões, estrutura favorita | "Frases curtas. Pergunta retórica no gancho. Fecha com critério prático, não com frase de efeito." |
| `purpose.md` | Propósitos de vida e de trabalho: para que o clone existe | "Ajudar quem está começando a usar IA sem medo. Crescer sem virar guru." |

Regra de ouro: **escreva os arquivos com as suas palavras, não com
as da IA.** Se você pedir para a IA escrever o `soul.md`, o clone
nasce com a voz da IA — e é exatamente isso que você está tentando
evitar. Escreva à mão, mesmo que seja curto. Curto e seu vale mais
que longo e genérico.

## Alimentação — o clone come o seu conteúdo

O clone precisa de material seu para aprender o seu jeito. Alimente
nesta ordem de valor:

1. **Textos que você já publicou** — posts, artigos, roteiros, livros.
   É o melhor treino: é você falando de verdade, sem filtro de prompt.
2. **Transcrições** — vídeos e áudios seus transcritos. O jeito falado
   é diferente do escrito, e o clone precisa dos dois.
3. **Decisões documentadas** — "neste caso eu fiz X porque Y". O clone
   aprende o seu critério, não só o seu vocabulário.
4. **Correções** — toda vez que você corrige uma saída do clone, a
   correção volta para os arquivos `.md` (veja o loop abaixo). É aqui
   que o clone fica bom de verdade.

O que NÃO alimentar: conteúdo de terceiros como se fosse seu, textos
gerados por IA sem revisão, ou material que você não endossaria
publicamente. O clone repete o que come — lixo dentro, lixo fora.

## O loop de retroalimentação (é aqui que mora a qualidade)

Criar o clone leva uma tarde. Fazer ele ficar bom leva ~3 meses de
uso diário. O loop:

1. **Peça** — use o clone para escrever algo real (um roteiro, uma
   estratégia, um post). Trabalho real, não teste de brinquedo.
2. **Compare** — leia a saída e marque o que soa como você e o que
   não soa. Seja específico: "eu nunca diria 'em última análise'",
   "eu começaria com a pergunta, não com a definição".
3. **Corrija o arquivo, não o prompt** — a correção vai para o `.md`
   certo (`voice.md` para jeito de falar, `ethics.md` para limite
   cruzado, `soul.md` para posicionamento errado). Corrigir só no
   prompt da vez ensina nada ao clone de amanhã.
4. **Repeça amanhã** — o ganho é cumulativo. Em ~3 meses de uso
   diário, a taxa de reescrita cai drasticamente: você passa de
   "reescrevo tudo" para "ajusto o final".

**Teste cego (marco de qualidade):** entregue um texto do clone para
alguém que te conhece bem, sem dizer quem escreveu. Se a pessoa não
percebe que não foi você, o clone está pronto para rascunhos
publicáveis. Se percebe, pergunte onde estranhou — a resposta é a
próxima correção para os arquivos.

## Privacidade e segurança

- **Os arquivos do clone são dados pessoais.** `soul.md` e
  `purpose.md` contêm quem você é. Não commite em repo público, não
  suba para serviço que você não controla, não compartilhe o diretório
  do clone inteiro com terceiros.
- **Nunca coloque segredo nos arquivos do clone.** Senha, token, chave
  de API, documento pessoal — nada disso pertence a um `.md` que o
  agente lê. Segredo vai para variável de ambiente (veja
  `agent-config-audit`).
- **O clone é você — com os seus vieses.** Ele vai reproduzir seus
  pontos cegos também. Antes de publicar qualquer saída em tema
  sensível, leia como se fosse de outra pessoa.
- **Autoria declarada.** Texto do clone publicado sem revisão é texto
  seu. Se o clone errar um fato, o erro é seu — revise antes de
  publicar, sempre. A regra do `anti-hallucination` vale aqui:
  verificar antes de afirmar.

## Exemplo

```text
Problema: roteiro de vídeo novo, mas sem tempo para escrever do zero
1. Arquivos do clone prontos: soul.md, ethics.md, voice.md, purpose.md
   + 20 posts seus + 3 roteiros anteriores como referência
2. Prompt: "escreva o roteiro deste tema no meu tom, usando a estrutura
   que eu uso nos roteiros anteriores"
3. Saída: primeira versão com gancho, blocos e fecho no seu ritmo
4. Correção: "eu nunca abro com definição, abro com pergunta" → vai
   para voice.md ("abrir sempre com pergunta, nunca com definição")
5. Próximo roteiro já nasce com a abertura certa — sem você repetir
   a correção
```

## Related skills

- `openclaw-persona-forge` — persona persistente, mas só para o harness OpenClaw (e em chinês); use quando o alvo for OpenClaw, não Claude Code
- `muse-assistente-pessoal` — assistente pessoal de tarefas (pedidos, agenda, monitoramento); use quando o trabalho for operacional, não escrita no seu tom
- `anti-hallucination` — verificar antes de afirmar; o clone herda a obrigação de não inventar fatos
- `agent-config-audit` — segredos nunca entram nos arquivos do clone; audite a configuração antes de expor o clone a um repo novo
- `superpowers` — o enquadramento "IA como superpoder" para não-programadores que constroem com IA
