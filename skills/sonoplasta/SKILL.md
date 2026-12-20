---
name: sonoplasta
description: "Sonoplastia para vídeos guiados por narração: escolhe trilha e efeitos, equilibra volumes e passa 15 medidas de qualidade no som pronto. Use quando for dar o passe de som num vídeo com narração e cenas prontas, quando a música compete com a voz, quando os efeitos se repetem ou soam artificiais, ou quando precisar provar a licença da trilha. Triggers on \"sonoplastia\", \"trilha sonora\", \"efeitos sonoros\", \"mixagem\", \"ducking\", \"passe de som\", \"o som do vídeo está ruim\". Não use para baixar música do YouTube (use baixar-musica), gerar música com IA (use music-ai-knowledge) ou montar o pipeline inteiro de vídeo (use pipeline-video-agente)."
---

# Sonoplasta — O Som Que Não Atrapalha a Voz

Vídeo guiado por narração vive ou morre pela voz. A trilha e os efeitos
existem para servir a voz — nunca para competir com ela. Esta skill é o
passe de som: recebe narração e cenas prontas e devolve trilha, efeitos e
volumes certos, com 15 medidas de qualidade no som finalizado.

**Princípio central:** se o ouvinte percebe o som antes de perceber o que
foi dito, o som está errado. Bom som de vídeo narrado é o que ninguém nota.

## Quando usar

- Dar o passe de som num vídeo com narração e cenas já prontas.
- A música compete com a voz, sobe e desce a cada pausa, ou cansa no meio.
- Os efeitos se repetem, soam artificiais ou estão altos demais.
- Escolher a trilha de um vídeo novo sem repetir a dos últimos vídeos.
- Provar a licença de uma trilha antes de publicar.

Não use para: baixar música do YouTube (`baixar-musica`); gerar música com
IA (`music-ai-knowledge`); montar o pipeline inteiro de vídeo, do roteiro à
montagem (`pipeline-video-agente`); editar imagem ou vídeo (`video-editing`).

## As 10 regras

### 1. A música espera 2 segundos de silêncio para subir

A trilha só sobe depois de 2 segundos seguidos sem voz. Menos que isso e
cada respiração vira uma onda de música — o erro clássico é a trilha
subindo e descendo sem parar. Meça no som pronto: conte as subidas.

### 2. No máximo 4 subidas de música por minuto

Acima disso, a trilha vira um efeito sanfona. Se o trecho pede mais
movimento, troque a música — não suba o volume da que está tocando.

### 3. Enquanto a voz fala, a música abre espaço

A trilha fica abaixo da voz e nunca disputa atenção com ela. O nível certo
é o que some quando a voz entra. Se for preciso escolher entre ouvir a
música e ouvir a voz, a voz ganha sempre.

### 4. Teto de efeitos por minuto

Defina um teto de efeitos por minuto antes de começar e respeite-o. Seções
inteiras podem — e devem — ficar sem efeito nenhum. Efeito só entra onde
contribui com algo: se tirar o efeito e nada se perde, tira o efeito.

### 5. Cada efeito, pelo menos 10 dB abaixo da voz

Meça o pico do efeito contra o pico da voz no mesmo trecho. Nenhum efeito
soa no volume da voz — nem no clímax, nem no momento mais importante do
vídeo. É justamente lá que o ouvinte mais percebe o defeito.

### 6. Um som marca uma única coisa

O mesmo som nunca representa dois eventos diferentes. Se dois eventos
precisam de som, são dois sons. E cada som marca a sua coisa **com
variação**: tenha de 3 a 8 gravações do mesmo efeito e alterne entre elas;
na repetição, varie o pitch um pouco para cima ou para baixo. O ouvido
decora repetição exata antes de perceber o som em si.

### 7. Efeitos de gravação real

Papel soa como papel, porta soa como porta. Prefira gravações do som real
da coisa a efeitos genéricos ou gerados sem referência. Se o efeito soa
"de mentira", troque a fonte — não o volume.

### 8. Tom de sala sempre

Por baixo da voz nunca há silêncio seco: sempre existe um tom de sala
baixo. O silêncio absoluto entre frases soa como erro de edição, não como
pausa. O tom de sala é o chão do som — baixo, constante, imperceptível.

### 9. Uma família de música por vídeo

Um vídeo, um estilo só de música. A trilha entra e sai em vez de cobrir o
vídeo inteiro do começo ao fim sem pausa. Música que nunca sai vira
papel de parede — e papel de parede cansa.

### 10. Rotação de 10 vídeos e licença provada

Uma trilha só retorna depois de 10 vídeos sem ela. E trilha só entra com
licença provada: uma música gravada tem duas partes, a **obra** e a
**gravação**. A obra fica livre 70 anos após a morte do compositor; a
gravação pertence a alguém até ser liberada. Cada trilha entra com o texto
da licença copiado da página de quem gravou, e a prova fica salva junto ao
projeto. Sem prova, sem trilha.

## Checklist — as 15 medidas no som pronto

Passe as 15 medidas no som finalizado e registre o resultado de cada uma.
O vídeo só está pronto para publicar quando as 15 passam. Medida que
falha volta para correção e é medida de novo.

| # | Medida | Passa quando |
|---|--------|--------------|
| 1 | Voz inteligível | A voz é entendida do início ao fim, sem trecho abafado pela música |
| 2 | Espera de 2 s | A música só sobe após 2 s seguidos de silêncio |
| 3 | Subidas por minuto | No máximo 4 subidas de música por minuto |
| 4 | Subida só em pausa | Nenhuma subida de música no meio de uma frase |
| 5 | Teto de efeitos | Efeitos por minuto dentro do teto definido; nenhuma seção acima do teto |
| 6 | Nível dos efeitos | Cada efeito pelo menos 10 dB abaixo da voz no mesmo trecho |
| 7 | Nenhum efeito no volume da voz | Nenhum efeito soa no volume da voz, nem no clímax |
| 8 | Um som, uma coisa | Nenhum som representa dois eventos diferentes |
| 9 | Variação | 3 a 8 gravações por efeito, em alternância, com pitch variado na repetição |
| 10 | Gravação real | Cada efeito é o som real da coisa que marca |
| 11 | Tom de sala | Tom de sala baixo sob toda a voz; nunca silêncio seco |
| 12 | Família única | Uma só família de música no vídeo inteiro |
| 13 | Música entra e sai | A trilha tem entradas e saídas; não cobre o vídeo inteiro |
| 14 | Rotação | A trilha não foi usada nos 10 vídeos anteriores |
| 15 | Licença | Obra e gravação verificadas, texto da licença copiado, prova salva |

## Fontes de trilha e efeitos

- **Trilha:** gravações em domínio público ou CC0 — por exemplo,
  gravações de orquestras públicas e intérpretes que liberam em CC0 — ou
  bibliotecas com licença escrita e clara. A fonte só vale se a licença
  estiver escrita e salva.
- **Efeitos:** pacotes de efeitos com licença permissiva e licença por
  arquivo — por exemplo, os pacotes GameAudioGDC da Sonniss e o Mixkit.
  Prefira pacotes que dizem, por escrito, o que pode ser feito com cada som.
- **Regra de ouro:** se a licença não está escrita e salva, o som não entra.

## Fluxo 1 — passe de som por vídeo

**Entradas:** narração (WAVs por parte), plano de clipes ou montagem,
lista de eventos na tela com timestamps, histórico de trilhas dos últimos
10 vídeos.

1. **Ouça a narração e marque as pausas.** Marque os silêncios de 2 s ou
   mais — só neles a música pode subir. Marque também as respirações, para
   garantir que nenhuma vira subida.
2. **Escolha a família e uma trilha só.** Uma família por vídeo, uma trilha
   por vídeo. Cheque a rotação (regra 10 vídeos) e a licença antes de
   qualquer outra coisa.
3. **Mapeie eventos para efeitos.** Um som por evento, com 3 a 8 variações.
   Monte a tabela evento → som → timestamp → volume.
4. **Aplique ducking e níveis.** Música abre espaço para a voz; efeitos
   pelo menos 10 dB abaixo da voz; tom de sala baixo sob tudo.
5. **Rode as 15 medidas.** Meça o som pronto, registre cada resultado e
   corrija o que falhou. Medida que falha volta para o passo 4.
6. **Compare antes e depois.** Veja o Fluxo 2 antes de publicar.

**Saídas:** plano de som (trilha escolhida, efeitos com timestamps,
volumes, tom de sala) + relatório das 15 medidas com o resultado de cada
uma.

## Fluxo 2 — comparação antes e depois no mesmo trecho

1. Pegue um mesmo trecho de 30 a 60 segundos e monte duas versões — som
   antigo e som novo — com a mesma voz e as mesmas cenas. Só o som muda.
2. Ouça as duas em ordem aleatória, sem saber qual é qual, e marque: qual
   compete menos com a voz, qual repete menos, qual soa mais natural.
3. Só publique a versão nova se ela ganhar nas três. Se empatar, o passe
   de som ainda não está pronto — volte ao Fluxo 1.

## Anti-padrões

- **Música subindo a cada respiração.** Silêncio de menos de 0,2 s já
  dispara a subida: já se viram 119 subidas em pouco mais de 7 minutos.
- **40 efeitos por minuto.** O som vira ruído e o ouvinte desliga.
- **O mesmo arquivo centenas de vezes.** Um som de lápis tocado 468 vezes,
  93 num só vídeo: o ouvido decora e enjoa. Varie ou troque.
- **Efeito no volume da voz no clímax.** O ouvinte marca o defeito
  justamente no momento que mais lembra.
- **Catálogo curto demais.** 18 músicas para 18 vídeos longos é repetição
  garantida — a mesma abertura em 3 de cada 4 vídeos.
- **Silêncio seco sob a voz.** Soa como erro de edição. Tom de sala
  sempre.
- **Trilha sem prova de licença.** Sem o texto da licença salvo, é risco
  de reivindicação ou bloqueio depois de publicado.

## Skills relacionadas

- `pipeline-video-agente` — pipeline de vídeo áudio-first; o passe de som
  entra depois da montagem, antes de publicar.
- `baixar-musica` — baixar áudio (uso pessoal e com permissão).
- `music-ai-knowledge` — gerar música com IA.
- `video-editing` e `post-production-pipeline` — edição e pós-produção.
- `youtube-packaging` — título, descrição e thumbnail do vídeo pronto.
