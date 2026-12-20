---
name: muse-colab-gpu-offload
description: "Fazer o Muse alugar GPU do Google Colab via Colab CLI e gerar os assets pesados de um vídeo explicador com avatar: imagem do apresentador (Z-Image-Turbo), narração (Irodori-TTS com autocheck por transcrição) e lip-sync (InfiniteTalk, com o truque de +1s de silêncio), montando tudo com Python + FFmpeg e autocheck de sincronia. Use quando pedir ao Muse para criar um vídeo com narrador sozinho, alugar GPU L4 no Colab, instalar o Colab CLI no workspace do Muse, ou quando aparecerem approval cards de pypi.org/colab.dev e login do Colab. Triggers on \"muse colab\", \"colab cli muse\", \"gpu colab muse\", \"vídeo avatar muse colab\", \"Z-Image-Turbo\", \"Irodori-TTS\", \"InfiniteTalk\", \"compute units\", \"alugar GPU L4\". Non-trigger: gerar vídeo sem GPU externa ou sem Muse (use claude-video, ai-media-generator ou remotion-video-creation) ou alugar GPU fora do Colab (use local-ai-hardware)."
---

# Muse + Google Colab — Offload de GPU para Vídeo com Avatar

O Muse tem um computador próprio por trás do chat e resolve quase
tudo sozinho — mas gerar imagem, voz e lip-sync de um vídeo é trabalho
pesado demais para rodar só ali. A solução do vídeo: o Muse usa a
ferramenta oficial de linha de comando do Google Colab (Colab CLI),
direto do workspace dele, aluga uma placa de vídeo (GPU L4) do Colab,
entrega só o processamento pesado para lá e traz os assets prontos de
volta. O usuário nunca abre a tela do Colab: tudo acontece dentro do
chat do Muse, da pesquisa até a exportação do vídeo final.

Fonte: RICOのAIラボ, "Meta Muse × Google Colab Made a 1.5-Min Avatar
Explainer Fully Automatically!"
(`y0k_6kCVzkY`, https://www.youtube.com/watch?v=y0k_6kCVzkY).
**Atenção: o vídeo é em japonês; a transcrição usada aqui está em
inglês.** Nomes de modelos, telas e valores foram extraídos dessa
transcrição — confirme termos e preços no presente antes de usar.

## Quando usar

- Pedir ao Muse para criar sozinho um vídeo explicador com narrador
  (apresentador falando para a câmera + slides + legendas + narração).
- Instalar o Colab CLI no workspace do Muse pela primeira vez e passar
  pelo login do Google com compute units.
- Entender e resolver os approval cards ("Allow Muse to share
  information with pypi.org?" / "...with colab.dev?") e os timeouts
  deles.
- Gerar os três assets no Colab: imagem do apresentador, narração e
  lip-sync.
- Montar o vídeo com Python + FFmpeg e rodar o autocheck de sincronia
  legenda/áudio.
- Estimar custo em compute units de um vídeo curto.

Não use para: gerar vídeo sem GPU externa ou sem Muse (isso é
`claude-video`, `ai-media-generator`, `fal-ai-media` ou
`remotion-video-creation`), nem para alugar GPU fora do Colab (isso é
`local-ai-hardware`).

## Conceitos

### O que o Colab faz aqui (e o que o Muse faz sozinho)

| Etapa | Onde roda | O quê |
|---|---|---|
| Pesquisa, roteiro, montagem, autocheck | Workspace do Muse | Muse lê blogs e páginas de ajuda oficiais, escreve o roteiro, monta o vídeo com Python + FFmpeg e confere a sincronia |
| Imagem do apresentador | GPU alugada no Colab | Z-Image-Turbo (texto → imagem) |
| Narração | GPU alugada no Colab | Irodori-TTS (texto → voz, em japonês no vídeo) |
| Lip-sync da abertura | GPU alugada no Colab | InfiniteTalk (imagem + áudio → vídeo com boca sincronizada) |

O aluguel da GPU é pago com **Colab compute units**. O vídeo final
é baixado no chat pelo menu "Download".

### Os três assets

1. **Imagem do apresentador — Z-Image-Turbo.** Modelo de texto para
   imagem publicado no Hugging Face por um time chamado Tongyi-MAI,
   com licença que permite uso comercial — qualquer pessoa pode
   baixar e usar de graça. É leve o bastante para caber numa placa de
   16 GB e é bom em imagens foto-realistas e em desenhar exatamente
   como instruído. O Muse escolhe sozinho a imagem que atende aos
   requisitos. O Muse também tem geração de imagem própria, mas neste
   fluxo o trabalho pesado de imagem roda no Colab.
2. **Narração — Irodori-TTS.** Gera o áudio da narração (em japonês,
   no vídeo) e **transcreve o próprio áudio para conferir**
   automaticamente. Neste vídeo a voz foi feita só a partir de um
   texto descrevendo como ela deveria soar — por isso soa um pouco
   sintética. O Irodori-TTS também tem um recurso de ler com voz
   parecida com uma gravação de amostra que você fornece; se a voz
   sintética incomodar, gerar com uma gravação da sua própria voz pode
   funcionar melhor.
3. **Lip-sync da abertura — InfiniteTalk.** Gera o vídeo do
   apresentador falando a partir da imagem e do áudio. Tem uma
   peculiaridade: **a boca quase não se move durante cerca do
   primeiro segundo do áudio**. O truque: adicionar 1 segundo de
   silêncio no início do áudio da abertura antes de gerar o lip-sync
   e cortar esse primeiro segundo na montagem — assim a boca já se
   move naturalmente quando a voz começa.

### Custo e tempo medidos no vídeo

- Vídeo de ~1,5 minuto: **45 a 55 minutos** do envio do prompt até o
  fim, usando **~1,1 a 1,4 compute units**.
- O plano recomendado no vídeo é o **Google AI Pro: ¥2.900/mês**
  (assinado via Google One), que dá **200 compute units por mês**,
  além de acesso aos modelos de IA do Google (o vídeo cita o Gemini 4
  Neon, que o plano inferior Plus não inclui) e, no Japão, um plano
  individual do YouTube Premium Lite. **Preços e benefícios são os do
  vídeo — confirme no presente; valores em iene e benefícios
  regionais podem ter mudado.**
- Planos do Google One que só adicionam armazenamento **não incluem**
  compute units. Compute units também **não são dadas durante o
  período de teste gratuito** do Google One — começam quando a
  assinatura paga inicia.
- Dá para assinar um plano Google AI e o plano próprio do Colab ao
  mesmo tempo na mesma conta Google: as compute units se somam no
  mesmo saldo.

## Workflow

### Passo 0. Setup único — instalar o Colab CLI em caminho persistente

Peça ao Muse para instalar o Colab CLI oficial **num lugar que
sobreviva a resets do ambiente** e levar a instalação até logo antes
do login. O comando exato de instalação **não está na transcrição —
não invente um comando `pip install`**; peça ao Muse para instalar a
ferramenta oficial seguindo a documentação do Colab e confirme que o
caminho é persistente.

Durante a instalação aparecem approval cards (veja o passo 1) — é
normal.

### Passo 1. Approval cards — o que aparece e o que apertar

Um approval card aparece sempre que o Muse conecta a um site que você
ainda não marcou como "Always allow for this site". São três botões:
**"Allow once"**, **"Always allow for this site"** e **"Don't allow"**.

| Card | Quando aparece | O que fazer |
|---|---|---|
| "Allow Muse to share information with pypi.org?" | Ao buscar a ferramenta do Colab no repositório de pacotes Python | "Allow once" cobre só um download — o mesmo card pode aparecer muitas vezes durante a instalação. "Always allow for this site" vale para pypi.org e todos os subdomínios, e os cards desse site param de aparecer |
| "Allow Muse to share information with colab.dev?" | Depois do login, quando o Colab CLI fala com o Colab (ex.: ao conectar na GPU alugada) | Para o vídeo sair sem intervenção, escolha **"Always allow for this site"**. O card avisa que a permissão vale para colab.dev e todos os subdomínios |

Regras de timeout, mostradas no vídeo:

- Se você não apertar o card na hora, **ele expira e aquela execução
  falha**.
- No vídeo, depois de apertar "Always allow for this site" no
  primeiro card do colab.dev, **nenhum outro card apareceu até o
  fim**.
- Se falhar por timeout, **o login do Google continua válido** — não
  precisa recomeçar do zero. Basta pedir ao Muse "one more time" (uma
  vez mais) que ele tenta a conexão de novo.
- Se escolheu "Allow once" e for apertando card por card, ou demorar
  no primeiro, fique de olho no tempo de espera.

Para revisar as permissões depois: menu no canto inferior esquerdo
→ "Settings" → "Permissions". Lá dá para ver se o padrão é "Always
ask" e a lista de sites atualmente permitidos.

### Passo 2. Login no Google com compute units

Depois da instalação, aparece no chat um **"Colab CLI login link"**.

1. Clique no link — abre a tela "Sign in with Google" / "Choose an
   account". Escolha a conta Google **que tem compute units**.
2. Se essa conta já entrou no app antes, aparece "You're signing back
   in to Google Auth Library" — aperte "Next".
3. Confira as permissões pedidas, continue, e uma página chamada
   **"gcloud CLI Remote Login"** mostra um código de autorização.
4. **Copie o código, cole no chat do Muse e envie** — o login está
   completo.

Atenção ao tempo: o estado de espera pelo login **pode expirar se
passar muito tempo e o ambiente do workspace reiniciar**. Assim que
receber o link, faça o login e cole o código o quanto antes.

#### Plano gratuito vs. pago

- **Plano gratuito do Colab:** usos como controle remoto são
  proibidos e as sessões podem ser encerradas sem aviso.
- **Plano pago:** essa restrição é suspensa enquanto você tiver
  compute units restantes.

### Passo 3. O prompt da produção (o que enviar ao Muse)

Para a produção real, cole no chat um prompt cobrindo tópico, nome do
programa, como fazer o vídeo e como conferir — e anexe um documento
descrevendo os passos do lip-sync. O Muse então:

1. Pesquisa blogs e páginas de ajuda oficiais e escreve o roteiro.
2. Aluga a GPU L4 no Colab e gera os três assets (imagem,
   narração com autocheck por transcrição, lip-sync com o truque de
   +1s de silêncio).
3. Monta um único vídeo com Python + FFmpeg.
4. Confere sozinho problemas de sincronia entre legenda e áudio.
5. Posta o vídeo no chat.

Exemplo de prompt (adapte tópico, idioma e nome do programa; o vídeo
original era em japonês — ajuste a narração para o seu idioma):

```text
Crie um vídeo explicador de ~1,5 minuto sobre <TÓPICO>, no programa
<NOME DO PROGRAMA>, com um apresentador falando para a câmera na
abertura e slides explicativos no restante.

Regras de execução (não pare no meio):
- Continue sem esperar minha resposta mesmo depois de postar
  atualizações de progresso.
- Enquanto aguardar algo, cheque o status a cada 2 a 3 minutos.
- Se uma conexão for recusada, pause e tente de novo automaticamente.
- Se um passo falhar, corrija a causa e tente de novo; se ainda
  falhar depois de duas correções, devolva a GPU alugada, pare e me
  diga onde parou e por quê.

Assets no Colab (GPU L4):
- Imagem do apresentador com Z-Image-Turbo; escolha a que atender
  aos requisitos.
- Narração com Irodori-TTS; transcreva o áudio gerado para conferir
  automaticamente.
- Lip-sync da abertura com InfiniteTalk: adicione 1 segundo de
  silêncio no início do áudio antes de gerar e corte esse primeiro
  segundo na montagem, para a boca se mover desde o início da fala.

Slides e sincronia:
- Mostre cada slide quando a primeira frase dele começar na
  narração (não um slide por frase solta — a troca atrasada deixa o
  vídeo uma frase atrás do áudio).

Precisão do roteiro:
- Leia não só o corpo dos artigos, mas também notas de rodapé,
  letras miúdas e tabelas das páginas de ajuda; anote as condições
  (ex.: o que muda entre usuários gratuitos e pagos).
- Entregue, junto com o roteiro, uma tabela ligando cada frase do
  roteiro ao texto original em inglês da fonte.

Montagem e verificação:
- Monte um único vídeo com Python + FFmpeg.
- Confira você mesmo a sincronia entre legenda e áudio antes de
  entregar.
- Se não conseguir uma GPU L4, pare e me avise — não alugue outro
  tipo de GPU sem me perguntar.
```

### Passo 4. As três dicas que fazem o vídeo terminar limpo

O vídeo lista três dicas — inclua todas no prompt:

1. **Não deixe o Muse parar no meio de tarefa longa.** Enquanto gera
   imagem, áudio e lip-sync, o Muse pode postar uma atualização e
   ficar esperando resposta, ou parar porque o site de onde baixa os
   modelos está ocupado e recusou a conexão temporariamente. As
   instruções do exemplo acima (seguir sem esperar, checar status a
   cada 2–3 minutos, retentar após pausa, corrigir a causa e retentar,
   devolver a GPU e parar após duas correções relatando onde e por
   quê) resolvem isso.
2. **Especifique quando trocar de slide.** Se você só disser como
   dividir os slides, o próximo slide pode aparecer cerca de uma
   frase atrasado em relação à narração. Regra: mostrar cada slide
   quando a primeira frase dele começa.
3. **Deixe o roteiro mais preciso.** A IA pode inventar sozinha os
   nomes de quem escreveu os artigos oficiais ou deixar de fora
   notas importantes sobre diferenças entre planos gratuitos e pagos.
   Peça para ler rodapés, letras miúdas e tabelas, anotar as
   condições e entregar uma tabela ligando cada frase do roteiro ao
   texto original em inglês.

### Passo 5. Montagem e autocheck

O Muse monta o vídeo com Python + FFmpeg e confere sozinho a
sincronia entre legenda e áudio antes de entregar. O que conferir na
entrega:

- A boca do apresentador se move desde o início da fala (o corte do
  +1s de silêncio foi aplicado).
- Cada slide aparece quando sua primeira frase começa.
- A narração transcrita bate com o roteiro (autocheck do Irodori-TTS).
- Nenhuma frase do roteiro sem fonte na tabela de correspondência.

O vídeo final é salvo no seu dispositivo pelo menu "Download" do
chat.

## GPU: o que o vídeo mostra e o que não mostra

- **Verificado na transcrição:** GPU **L4** alugada via Colab CLI,
  paga com compute units. Se não houver L4 disponível no momento, o
  prompt do vídeo manda parar e avisar — não alugar outro tipo.
- **Não verificado:** outros tipos de GPU (A100, G4 etc.) **não são
  mencionados na transcrição**. Não assuma que o mesmo fluxo, custo
  ou disponibilidade valem para eles — confirme no presente antes de
  pedir outro modelo de GPU.
- A disponibilidade da L4 varia conforme o momento: se não conseguir
  uma, espere um pouco e tente de novo.

## Outras ferramentas e agentes

O vídeo mostra o fluxo com o Muse, mas afirma que o mesmo setup
funciona com outros agentes de IA, como Antigravity e Claude Code —
o autor diz usar o Colab a partir do Claude Code. Regra geral do
vídeo: **se o agente consegue rodar o Colab por comandos a partir do
workspace dele, o fluxo se transfere**. Isso não foi demonstrado
passo a passo no vídeo para esses agentes — **não verificado** em
detalhe aqui.

## Anti-patterns

- **"Allow once" em tudo e sumir** — o card expira, a execução falha
  e você volta do zero no passo (o login sobrevive, mas a corrida não).
  Para produção sem supervisão, use "Always allow for this site" em
  pypi.org e colab.dev.
- **Demorar para colar o código de login** — o estado de espera pode
  expirar se o workspace reiniciar. Recebeu o link, faça o login na
  hora.
- **Instalar o Colab CLI num caminho descartável** — se o ambiente
  resetar e a ferramenta sumir, o setup recomeça. Instale em caminho
  persistente desde a primeira vez.
- **Pedir o vídeo sem as regras anti-parada** — sem "continue sem
  esperar", "cheque a cada 2–3 minutos" e "retente após recusa", o
  Muse pode parar no meio esperando você ou desistir num erro
  transitório de download de modelo.
- **Gerar o lip-sync com o áudio cru** — sem o +1s de silêncio no
  início, a boca fica quase parada no primeiro segundo e o vídeo
  nasce com a fala dessincronizada.
- **Só dizer como dividir os slides** — sem a regra "mostre o slide
  quando a primeira frase começa", os slides ficam uma frase atrás
  da narração.
- **Deixar a pesquisa por conta da IA sem checagem** — nomes de
  autores inventados e condições de plano gratuito vs. pago omitidas
  são os erros típicos; exija rodapés, letras miúdas, tabelas e a
  tabela frase → fonte.
- **Trocar a GPU quando a L4 não está disponível** — o prompt do
  vídeo manda parar e avisar; alugar outro tipo muda custo e
  comportamento sem você saber.
- **Assinar plano só de armazenamento achando que ganha compute
  units** — planos do Google One que só adicionam armazenamento não
  incluem compute units, e não há units durante o trial gratuito.

## Best practices

- Faça o setup uma vez e bem feito: CLI em caminho persistente,
  "Always allow for this site" em pypi.org e colab.dev, login com a
  conta que tem compute units.
- Guarde o prompt de produção como modelo: regras anti-parada, regra
  de troca de slide, exigência de fontes e o truque do +1s de
  silêncio no lip-sync — são esses detalhes que fazem o vídeo sair
  sem supervisão.
- Peça a tabela frase → fonte em inglês junto com o roteiro: é o
  que impede alucinação de autores e condições.
- Acompanhe o custo: ~1,1–1,4 compute units por vídeo de 1,5 min no
  exemplo do vídeo; com 200 units/mês do Google AI Pro, dezenas de
  vídeos curtos cabem no mês — **recalcule com os preços atuais
  antes de planejar volume**.
- Se um card expirar, não recomece do zero: o login persiste; peça
  "one more time" e deixe o Muse retentar a conexão.
- Revise permissões em Settings → Permissions de tempos em tempos —
  "Always allow" é conveniente, mas é uma permissão permanente para
  aquele site e subdomínios.
- Para voz menos sintética, forneça uma gravação de amostra da sua
  voz ao Irodori-TTS em vez de só descrever a voz por texto.
- Se a L4 não estiver disponível, espere e tente de novo em vez de
  improvisar outra GPU.

## Related skills

- `claude-video` — criação de vídeo com Claude Code (outro harness,
  sem offload de GPU)
- `ai-media-generator` — geração de mídia por IA em geral
- `fal-ai-media` — geração de imagem/vídeo/áudio via fal.ai
- `remotion-video-creation` — vídeo programático com Remotion
- `video-cut-pipeline` — pipeline de cortes de vídeo
- `pipeline-video-agente` — pipeline de vídeo operado por agente
- `video-editing` — edição de vídeo em geral
- `hyperframes-codex-video` — vídeo com Codex/Hyperframes
- `gemini-notebook-video` — vídeo com Gemini/NotebookLM
- `vox-style-video` — vídeo estilo Vox
- `ugc-seedance-talking-head` — talking head UGC com Seedance
- `manim-video` — vídeo animado com Manim
- `finops-tokens-ia` — controle de custo de tokens e cotas de IA
