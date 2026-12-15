---
name: hato-tracklist
description: Use when extracting, filtering or reporting tracklists from HATO's Crate Digging Show (HCDS) on YouTube - pulls episode descriptions, classifies each track as dnb/dubstep/other, resolves unclassified tracks from external signals (Deezer, MusicBrainz, YouTube channel, SoundCloud), and emits a markdown report with timestamped YouTube links. Triggers on "tracklist", "HATO", "HCDS", "crate digging", "set list do HATO", "filtrar faixas por genero", "quais faixas dnb tocaram", "classificar tracklist", "hato-tracklist".
metadata:
  origin: ECC
---

# HATO HCDS - tracklists e filtro por genero

Pipeline sem dependencias npm para transformar os episodios do
**HATO's Crate Digging Show** (canal `@hato.dj`) em um relatorio markdown de
faixas filtradas por genero, cada uma com link direto para o minuto exato.

O trabalho tem duas metades: a parte **deterministica** (baixar descricao,
parsear, filtrar, montar markdown) fica nos scripts; a parte **de julgamento**
(decidir o genero de uma faixa desconhecida) fica com o agente, que grava a
decisao no cache com `set`. Sem esse segundo passo, `classify` devolve um
relatorio quase vazio - ele nao adivinha o que o seed nao cobre.

## Quando usar

- "Quais faixas de drum'n'bass tocaram nos ultimos episodios do HATO?"
- "Extrai a tracklist do HCDS 206" / "pega a tracklist do crate digging"
- "Essas faixas sao dubstep ou dnb?" / "classifica essa tracklist"
- "Faz um relatorio das faixas do HATO com link pro minuto"
- "Quais faixas ainda estao sem genero?"

## Pre-requisitos

| Requisito | Detalhe |
|---|---|
| Node >= 18 | `.mjs` com top-level await e `fetch` (usado em `lookup.mjs`) |
| `yt-dlp` no PATH | `yt-dlp.exe` no Windows, `yt-dlp` no macOS/Linux. Necessario para `list` (sem cache), `extract`, `--comments` e `lookup.mjs` |
| Nenhum pacote npm | A skill e zero-dependency por design - nao adicione `npm install` |

Se `yt-dlp` faltar, o script aborta com a mensagem de instalacao. Os comandos
`pending`, `set` e `classify` funcionam offline sobre o que ja estiver em
`out/episodes/`.

## Comandos

Rode sempre a partir da raiz da skill (`skills/hato-tracklist/`).

| Comando | Flags | O que faz |
|---|---|---|
| `node scripts/hato.mjs list` | `--from N`, `--limit K` | Lista episodios HCDS (`n`, `videoId`, titulo). Usa `out/episodes.json`; so bate no YouTube se o cache nao existir |
| `node scripts/hato.mjs extract` | `--from N`, `--episodes 206,207`, `--comments`, `--force` | Baixa a descricao de cada episodio e grava `out/episodes/HCDS-<n>.json`. `--comments` cai para o comentario fixado quando a descricao nao tem tracklist. `--force` re-extrai mesmo se o arquivo existir |
| `node scripts/hato.mjs pending` | `--from N` | Lista as faixas ainda sem genero no cache (a fila de trabalho do agente) |
| `node scripts/hato.mjs set` | `--track "Artista - Faixa"`, `--genre dnb\|dubstep\|other`, `--confidence high\|medium\|low`, `--note "..."`, `--source "..."` | Grava a decisao de genero em `data/classifications.json` |
| `node scripts/hato.mjs classify` | `--from N`, `--genres dnb,dubstep`, `--include-other`, `--strict` | Aplica seed + cache, imprime markdown, grava `out/report.md` e `out/last-report.json` |
| `node scripts/lookup.mjs` | `--from N`, `--all`, `--limit K` | Junta sinais externos de genero por faixa em `out/lookup.json`. **Nao classifica** - so levanta evidencia para o `set` |

`--genres` aceita aliases (`drum and bass`, `d&b`, `riddim`, `dub`).
`--strict` descarta resultados com confianca `low`.

## Fluxo canonico

```bash
cd skills/hato-tracklist

node scripts/hato.mjs list --limit 20          # 1. ver os episodios
node scripts/hato.mjs extract --from 200       # 2. baixar tracklists
node scripts/hato.mjs pending --from 200       # 3. ver o que falta classificar

node scripts/lookup.mjs --from 200 --limit 20  # 4. levantar evidencia externa

# 5. julgar e gravar cada faixa (uma por uma, com a evidencia do lookup)
node scripts/hato.mjs set --track "Waeys - Some Track" --genre dnb --source "soundcloud: Drum & Bass"

node scripts/hato.mjs classify --from 200 --genres dnb,dubstep   # 6. relatorio
```

Depois de `classify`, **abra `out/report.md`** e confira se as linhas fazem
sentido - exit code 0 nao prova que o filtro pegou as faixas certas.

## Modelo de classificacao

Precedencia, da mais forte para a mais fraca:

1. **cache** (`data/classifications.json`) - decisao humana/agente, via `set`
2. **seed** (`data/genres.seed.json`) - artista conhecido, curado a mao
3. **palavra-chave** - o nome da faixa/artista cita `dnb`, `neurofunk`,
   `liquid funk`, `jump up`, `dubstep`, `riddim`, `tearout`
4. **`unknown`** - fica de fora do relatorio e entra na fila de `pending`

Valores de confianca:

| Confianca | Origem |
|---|---|
| `high` | decisao manual com `--confidence high`, ou palavra-chave explicita |
| `medium` | seed por artista conhecido (default do `set`) |
| `low` | sem sinal suficiente |

`other` e uma decisao explicita ("sei que nao e dnb nem dubstep") e so aparece
com `--include-other`. `unknown` e diferente: significa "ninguem decidiu ainda".

O split de artistas do seed entende `,`, `&`, `feat.`, `ft.`, `x`, `/` e `+`.

## Evidencia externa: qual fonte acreditar

A ordem abaixo vale mais do que qualquer API de genero. Testado na pratica:
Beatport responde 403, Last.fm e Bandcamp devolvem "Client Challenge", e o
MusicBrainz simplesmente nao tem os artistas underground do show. Deezer
funciona, mas o genero do album e grosseiro demais (`Electro`, `Dance`).

| Fonte | Como obter | Peso |
|---|---|---|
| **SoundCloud `genre` + `tags`** do upload | `yt-dlp --flat-playlist --print "%(genre)s\t%(tags)s" "scsearch5:<faixa>"` | **mais forte** - o proprio uploader declara "Drum & Bass", "Dubstep", "Hard Techno" |
| **Selo / canal do upload no YouTube** | `yt-dlp --print "%(channel)s" "ytsearch3:<faixa>"` | forte quando o selo e inequivoco |
| Deezer (genero do album) | API `api.deezer.com` | fraco - so desempata |
| MusicBrainz (tags do artista) | `ws/2/artist?inc=tags` | ausencia **nao** e evidencia |

### Selos e o genero que entregam

Use esta tabela antes de gastar chamadas: o selo quase sempre resolve sozinho.

| Selo / canal | Genero |
|---|---|
| Night Bass, Box of Cats, Sweat It Out | bass house |
| WAKAAN, Subsidia (e irmaos do upload) | dubstep |
| Critical Music, Drum&BassArena, Monstercat Uncaged, Hospital | drum'n'bass |
| Scantraxx, Q-dance, Filthy Face, Art of Creation | hardstyle / rawstyle |
| Bounce & Bass, Teletech, Revised Records | hard techno |
| Neophyte, Harmony of Hardcore | hardcore / uptempo |

Cuidados que ja custaram classificacao errada:

- **Genero do artista nao e o genero da faixa.** SVDKO faz dubstep, mas a faixa
  do show estava marcada `Dance` no SoundCloud -> `other` com confianca media.
  PhatAdam e UK garage/house, nao dnb, apesar do contexto do episodio.
- **Nao promova um artista a "dnb" so por aparecer ao lado de um.** Waeys
  aparece em faixas dnb e em uma faixa propria; cada faixa precisa do seu sinal.
- **`sc[Dance]` / `sc[Electronic]` sao nao-respostas**, nao evidencia de bass.
- **A busca traz homonimos** (Ice Cube, Drake, I Prevail). Confira se o uploader
  bate com o artista antes de aceitar o genero.
- Quando tudo falha, grave `other` com confianca `baixa` e a nota dizendo por
  que - `other` explicito e melhor que `unknown` eterno na fila.

## Dados e artefatos

| Caminho | Papel | Regeneravel |
|---|---|---|
| `data/genres.seed.json` | lista curada de artistas dnb/dubstep | **nao** - editar a mao e o ponto |
| `data/classifications.json` | cache de decisoes (`set` escreve) | sim, mas perde o trabalho manual |
| `out/episodes.json` | catalogo de episodios do canal | sim (`list`) |
| `out/episodes/HCDS-<n>.json` | tracklist extraida por episodio | sim (`extract --force`) |
| `out/lookup.json` | evidencia externa por faixa | sim (`lookup.mjs`) |
| `out/report.md` | relatorio final | sim (`classify`) |
| `out/last-report.json` | contagens do ultimo relatorio | sim (`classify`) |

A chave do cache e `norm(artist)|norm(title)` - minusculas, sem acento, `&`
virando `and`, tudo que nao e alfanumerico colapsado em espaco. Duas grafias
diferentes da mesma faixa geram duas entradas: ao rodar `set`, copie a linha
exata que `pending` imprimiu.

## Limites conhecidos

- **Rate limit do YouTube.** `extract` dorme 1,2 s entre episodios; `lookup.mjs`
  dorme 150 ms por faixa e 1 s no MusicBrainz (que exige ~1 req/s). Em rajada o
  YouTube responde 429/bot-check - espere e reduza o lote, nao acelere.
- **Fallback de comentario.** So dispara com `--comments` e apenas quando a
  descricao nao rendeu nenhuma faixa `track`.
- **`Top Comment (Moment)`** e tratado como faixa real de proposito: o HATO
  toca essa faixa no ar. Nao "conserte" isso para descartar.
- **Precisao e o risco principal.** O seed cobre ~141 artistas; o resto cai em
  `unknown`. `classify` sozinho nao e resposta final.
- **MusicBrainz nao acha artista pequeno.** Ausencia de tag nao e evidencia.

## Manutencao

- Novo artista recorrente no show: adicione em `data/genres.seed.json` na lista
  do genero certo (minusculas, nome como aparece na tracklist).
- Genero errado no relatorio: corrija com `set` (o cache vence o seed), e so
  depois ajuste o seed para nao reintroduzir o erro.
- Script novo: mantenha o padrao - logica deterministica no `.mjs`, julgamento
  no agente, zero dependencia npm.

## Related skills

- `dnb-production` - contexto de genero e subgeneros de drum'n'bass
- `coletar-oportunidades-youtube` - mesmo padrao script-backed para YouTube
- `automacao-deterministica` - por que o parse fica no script e o julgamento nao
- `graph-engineering` - verificar varias faixas em paralelo quando o volume crescer
