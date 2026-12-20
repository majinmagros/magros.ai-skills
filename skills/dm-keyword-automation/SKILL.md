---
name: dm-keyword-automation
description: "Use when automating comment keyword to DM flows with UTM tracking and qualification scripts as a self-hosted ManyChat replacement. Triggers on \"keyword DM\", \"comment automation\", \"manychat replacement\", \"DM funnel\". Non-triggers: paid ads account operation (use ads-operator). Outcome: keyword map plus DM scripts plus UTM log plus qualification flow."
metadata:
  origin: ECC
---

# DM Keyword Automation

Replace hosted comment-to-DM tools (ManyChat-style) with a self-hosted loop:
public comment with keyword -> auto DM -> qualification script -> tracked link.

## When To Activate

- The user wants "comment X and I will send you Y" automation.
- The user wants to replace ManyChat with owned infrastructure.
- A funnel needs per-keyword DM scripts plus UTM tracking.
- Qualification must happen inside the DM before a human takes over.

## Workflow

### 1. Map keywords to assets

- List each trigger keyword and the asset it promises.
- One keyword -> one DM script -> one destination link. No shared links.
- Record the map in a table: keyword | script file | link | owner.

### 2. Build the DM script

- Opening line delivers the promised asset, no small talk first.
- Follow with at most 3 qualification questions, one per message.
- End with a single call to action (book, buy, reply).
- Keep each message under 45 words; mobile-first line breaks.

### 3. Tag every link with UTM

- Format: `?utm_source=<platform>&utm_medium=dm&utm_campaign=<keyword>`.
- One campaign value per keyword so reply rate maps to source post.
- Log sent links per day: date | keyword | sends | replies | clicks.

### 4. Wire the trigger

- Connect the platform messaging API or an automation bridge.
- Match comments case-insensitively; strip punctuation before matching.
- Rate-limit sends per account per hour; queue overflow for next window.
- Log every send with timestamp for audit.

### 5. Pixel and conversion check

- Fire the pixel event on link click and on the goal page.
- Compare DM clicks vs goal completions weekly per keyword.
- Kill keywords with clicks but zero completions after 200 sends.

### 6. Human handoff

- Route qualified replies to a human closer with full transcript.
- Unqualified replies get a polite exit plus one fallback asset.
- Never loop questions the user already answered.

## Anti-Patterns

- One generic DM script for all keywords -> untraceable funnel.
- Shared links without UTM -> source attribution lost.
- Instant send with no rate limit -> account flag or ban.
- Pixel on click but not on goal -> vanity metrics.

## Exemplo

```text
Post: "comenta EBOOK que te mando" → keyword EBOOK → DM com asset + 3 perguntas
Link: ?utm_source=instagram&utm_medium=dm&utm_campaign=ebook (1 por keyword)
200 envios, 60 cliques, 0 conclusões → kill keyword; qualificadas → closer humano
```

## Playbook Instagram (leva YouTube rodada 8)

Para DM de Instagram (estilo ManyChat): 1 keyword por post/carrossel + CTA no criativo + mini-chat de entrega na DM. Teste com conta fria antes de escalar. Para o funil completo long→shorts→DM, orquestre com epurpose-shorts-dm-funnel.

## Follow→DM, analytics nativo e expiração (leva YouTube 2026-12-03)

Fonte: biragreffe, "How to use MUSE better than 99% of people"
(`8ACiLH3M_A0`): automações nativas do Instagram via Muse — analytics
e follow→DM, com limite de validade para economizar tokens.

### Follow→DM (além do comment→DM)
- **Gatilho**: usuário novo segue a conta → DM automática de boas-vindas
  com o asset ou a oferta de entrada. Mesmo mapa 1 gatilho → 1 script →
  1 link com UTM da seção 3.
- **Regra**: follow→DM só dispara 1x por seguidor. Segundo follow (após
  unfollow) não re-dispara — evita loop de spam e flag da conta.
- **Não misture**: keyword de comentário e follow usam scripts diferentes;
  quem veio por follow não recebe o script de comentário.

### Analytics nativo (antes de automatizar, meça)
- Acompanhe por post/conta: visualizações, comentários, seguidores
  ganhos, taxa de resposta da DM. Sem baseline, não dá para saber se a
  automação ajudou ou atrapalhou.
- Revise 1x por semana: keyword com muito envio e pouca conclusão morre
  (regra dos 200 envios da seção 5); keyword com alta conclusão escala.

### Expiração da automação (~20 dias)
- **Toda automação nasce com prazo**: ~20 dias de validade. Ao expirar,
  ela para sozinha até você renovar.
- **Por quê**: automação velha esquecida continua gastando tokens e
  mandando DM fora de contexto (oferta expirada, asset trocado).
- **Rotina de renovação**: ao expirar, revise o script e o asset antes
  de renovar — nunca renove no automático sem olhar. Registre:
  automação | criada em | expira em | renovada? | o que mudou.
