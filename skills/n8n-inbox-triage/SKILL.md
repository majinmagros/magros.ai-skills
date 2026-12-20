---
name: n8n-inbox-triage
description: "Monte um agente de triagem de inbox no n8n (sem código): Gmail Trigger acorda o AI Agent (Tools Agent) com Gemini Flash no free tier, que classifica cada e-mail em reply / archive / urgent, rascunha respostas com Gmail Draft, loga tudo no Google Sheets e só envia com gate humano de aprovação. Use quando quiser automatizar a caixa de entrada sem deixar a IA enviar nada sozinha, montar seu primeiro agente no n8n, ou avaliar custos e o alerta de migração do n8n 3.0. Triggers on \"triagem de inbox n8n\", \"agente de e-mail n8n\", \"n8n gmail agent\", \"draft automático gmail\", \"inbox triage\", \"n8n 3.0 migration report\", \"primeiro agente n8n\". Non-trigger: orquestração genérica de agentes no n8n com MCP e guardrails (use n8n-agentic-flows); operação de e-mail sem n8n (use email-ops)."
metadata:
  origin: ECC
---

# n8n-inbox-triage — Um agente lê a inbox, você decide o envio

Um agente com um único trabalho: ler cada e-mail novo, separar o que
precisa de resposta, o que é urgente e o que pode ser arquivado, rascunhar
as respostas e registrar tudo numa planilha — sem enviar uma palavra sem
a sua aprovação.

Fonte: AutomateLab AI, "Build Your First AI Agent with n8n (No Code)"
(`wINk2IxyJaY`, 8:31, publicado em 24 nov 2026, sobre o n8n 2.47.7).
Detalhes complementares conferidos no guia escrito da Blockframe
(https://www.blockframe.cloud/blog/build-an-inbox-triage-agent-in-n8n-it-drafts-you-decide).

> **LEIA ANTES DE USAR — O QUE NÃO PÔDE SER VERIFICADO**
>
> A transcrição deste vídeo estava **inacessível** (VideoUnplayable).
> Todos os passos abaixo foram extraídos da **descrição oficial
> detalhada** do vídeo e do guia escrito da Blockframe — não de uma
> transcrição nem de uma gravação de conta real.
>
> As telas do vídeo são **reconstruções** da interface real do n8n,
> montadas a partir da documentação e dos layouts verificados dos nós.
> O próprio autor avisa na tela: *"SCREEN-STYLE DEMO — built from the
> real interface. Not a recording."* Ele não rodou uma conta n8n ao
> vivo no vídeo — nenhum servidor, nenhum login — e todos os e-mails
> de demonstração são dados fictícios (remetentes e assuntos falsos).
>
> Preços e datas foram conferidos pelo autor em **16 nov 2026**; o
> guia escrito foi atualizado em 3 dez 2026. **Confirme preços, limites
> e versões no presente** antes de subir o fluxo para produção — um
> teste real exige um trial do n8n Cloud (14 dias, sem cartão) no seu
> próprio e-mail, ou um servidor self-hosted.

## Quando usar

- Você quer que a IA leia, classifique e rascunhe respostas para a sua
  caixa de entrada — mas **nada sai sem você aprovar**.
- É o seu primeiro agente no n8n e você quer um fluxo pequeno, de ponta
  a ponta, com um único trabalho bem definido.
- Você quer estimar o custo real (licença, servidor, cérebro) antes de
  automatizar o e-mail.
- Você está avaliando o upgrade para o n8n 3.0 e precisa saber o que
  quebra (veja o alerta abaixo).

Não use para: orquestração de agentes com MCP, guardrails complexos e
múltiplos triggers (isso é `n8n-agentic-flows`); operação de e-mail
fora do n8n (isso é `email-ops`); defesa de runtime contra prompt
injection em agentes em geral (isso é `agent-guardrails`).

## Arquitetura — as 5 partes no canvas

| # | Parte | Papel |
|---|---|---|
| 1 | **Trigger** | Gmail Trigger — cada e-mail novo acorda o agente |
| 2 | **Agent node** | AI Agent node (Tools Agent) — o agente em si, o quadrado grande no meio do canvas. Desde a versão 1.82 todo AI Agent node é um Tools Agent: não há mais tipo de agente para escolher, só plugar as coisas nele |
| 3 | **Chat model** | Google Gemini Chat Model, modelo Flash — o cérebro, no free tier do Google (~20 req/dia; o limite exato aparece no AI Studio) |
| 4 | **Memory** | Simple Memory (opcional) — lembra a conversa da sessão atual; ao fechar o chat, esquece. Para triagem isso basta, porque cada e-mail é julgado por si só |
| 5 | **Tools** | Gmail + Google Sheets (veja abaixo) |

Sob o nó do agente há três sockets: um para o chat model (obrigatório),
um para a memória (opcional) e quantas tools você quiser — mas pelo
menos uma, senão o agente não tem nada para fazer.

**Max Iterations (padrão: 10)** limita quantas rodadas o modelo tem
antes de ser obrigado a responder. Impede um agente confuso de entrar
em loop infinito.

## Passo a passo

### 0. Cheque o alerta do n8n 3.0 antes de qualquer coisa

Veja a seção "Alerta n8n 3.0" abaixo. Se você vai instalar do zero,
pine a versão 2.47.7 (ou a última 2.x estável do momento) — um tag sem
pin pode pular para o 3.0 quando o stable sair.

### 1. Suba o n8n

**Rota gratuita (Community Edition):** licença $0, no seu próprio
servidor. Um servidor pequeno custa ~US$ 5–7/mês. A instalação
self-hosted mais rápida é o setup de uma linha, que checa o Docker,
escreve os arquivos de configuração e inicia uma instância nova:

```bash
curl -fsSL https://get.n8n.io | sh
```

Para uma instalação que você vai manter, escreva um compose file com
a versão pinada (exemplo do guia, versão 2.47.7):

```yaml
services:
  n8n:
    image: docker.n8n.io/n8nio/n8n:2.47.7
    restart: unless-stopped
    ports:
      - "5678:5678"
    volumes:
      - n8n_data:/home/node/.n8n
volumes:
  n8n_data:
```

```bash
docker compose up -d
```

**Rota Cloud:** trial de 14 dias, sem cartão, até 1.000 execuções.
Depois, Starter US$ 24/mês (US$ 20/mês no plano anual) — 2.500
execuções/mês, 1.600 AI credits/mês; Pro US$ 60/mês (US$ 50/mês no
anual) — 10.000 execuções/mês, até 9.600 AI credits/mês. Não há plano
Cloud gratuito permanente. Preços conferidos em 16 nov 2026 —
confirme no presente.

Regra de escolha: curioso, pegue o trial; inbox todo dia, self-host.

### 2. Ligue o cérebro (Gemini Flash)

Conecte o nó Google Gemini Chat Model com a sua chave da API do Google
(nas credenciais do nó). O modelo é o Flash, porque triagem é um
julgamento pequeno e o free tier significa cérebro a custo zero. Dá
para trocar por OpenAI ou Anthropic no mesmo socket — só muda a chave.
O limite exato do free tier (~20 req/dia) aparece no AI Studio.

### 3. Dê as tools ao agente — draft-only, nunca send

O agente recebe **duas tools**, ambas operações reais do n8n:

1. **Gmail — ler e-mails e criar rascunhos.** Não enviar. Criar
   rascunhos. É uma operação real do Gmail no n8n: resource `Draft`,
   operation `Create`. O rascunho fica no seu Gmail esperando você.
2. **Google Sheets — logar cada e-mail** que o agente toca, uma linha
   por e-mail, com remetente, assunto, categoria e status do rascunho.

Conecte as duas tools com **a mesma conta Google**, ou o agente falha
numa delas com um erro de autenticação que parece bug do fluxo.

> **Não dê ao agente a operação de envio do Gmail nesta etapa.**
> Draft-only é a rede de segurança, e ela fica ligada até o passo do
> gate humano (abaixo) estar funcionando.

### 4. Escreva a instrução que decide tudo (system message)

A system message é a instrução que você escreve para o agente em
linguagem simples. É nela que a triagem de fato acontece — o agente
só é tão bom quanto as suas instruções. Diga o que "urgente" significa
para você e como você fala. Uma instrução vaga produz classificação
vaga, e classificação vaga é como um e-mail urgente acaba arquivado.

Exemplo adaptado do guia (ajuste os critérios e o tom para você):

```text
You are an inbox triage assistant. For each new email, sort it into exactly one category:
- reply: the sender needs an answer from me
- archive: a newsletter, notification or automated message that needs no reply
- urgent: a customer problem, a missed delivery, a payment issue, or anything time-sensitive
Draft a short reply only for reply and urgent emails. Keep the draft in my voice: plain, direct, no greeting longer than one line. Never send anything. Log every email in the sheet with sender, subject, category and draft status.
```

Teste a instrução com e-mails reais antes de confiar nela. Se o agente
erra sempre o mesmo tipo de e-mail, **corrija a system message, não o
modelo**.

### 5. Teste com três e-mails fictícios — antes do Gmail real

Rode o fluxo com três e-mails de exemplo antes de apontá-lo para a sua
inbox real. O vídeo usa remetentes e assuntos falsos — faça o mesmo:

1. **Sarah, da Acme Corp**, pede para mover a call de quinta às 14h
   para sexta de manhã. Esperado: `reply`, rascunho curto oferecendo
   sexta às 10h.
2. **Newsletter, The Daily Grind edição 42.** Esperado: `archive`.
   Sem rascunho, sem resposta, só uma linha na planilha.
3. **Mike, cliente**, diz que o pedido não chegou, mas o rastreio diz
   "entregue". Esperado: `urgent`, rascunho de resposta, marcado em
   vermelho na planilha.

Confira o resultado à mão: três e-mails entram, dois rascunhos esperam
no Gmail, três linhas na planilha. Se algum dos três estiver errado,
corrija a system message, não o fluxo. Só depois que os três
classificarem certo conecte o Gmail Trigger real.

### 6. Gate humano — o agente propõe, você dispõe

No n8n dá para colocar um passo de aprovação humana em qualquer tool.
Quando o agente quer usar aquela tool, o fluxo pausa e você recebe um
pedido: aqui está a tool, aqui está o que a IA quer fazer com ela.
**Approve** e ela executa; **Deny** e ela é cancelada, e o agente é
avisado.

Troque a tool do Gmail de draft para send e coloque o gate humano na
frente. O agente rascunha uma resposta para a Sarah e pergunta "Send
this?" — você toca Approve e é enviado. Depois ele rascunha uma
resposta para um pedido de reembolso e você toca Deny — cancelado, e
o agente te avisa.

O agente pode enviar agora, mas só quando você disser. Isso não é uma
limitação — é o ponto inteiro do fluxo. **Não pule este passo:** um tom
mal interpretado e o agente manda a um cliente algo que você jamais
diria.

## Log em planilha

Uma linha por e-mail, com remetente, assunto, categoria (`reply` /
`archive` / `urgent`) e status do rascunho. A planilha é o seu painel
de auditoria: é por ela que você vê o que o agente fez — e o que ele
errou.

**A falha a temer é o urgente classificado como archive**, porque ela
é silenciosa. Confira a planilha diariamente na primeira semana e
leia as linhas de archive, não só as de urgente.

## Quando ele erra

Ele pode errar — é uma IA. Pode ler mal um tom, rascunhar algo formal
demais ou classificar um urgente como archive. É por isso que o fluxo
termina em rascunhos, não em envios.

- **Agente em loop ou travado:** geralmente é o Max Iterations. Leia
  o log de execução, veja qual tool ele ficava chamando, e suba o
  limite um pouco ou estreite a descrição da tool para ele parar de
  adivinhar.
- **Erro de auth numa tool só:** quase sempre as tools foram conectadas
  com contas Google diferentes — use a mesma conta nas duas.
- **Um tipo de e-mail sempre errado:** corrija a system message, não
  o modelo nem o fluxo.

## Custos

| Rota | Custo |
|---|---|
| Community Edition (self-hosted) | Licença $0 + VPS ~US$ 5–7/mês |
| Cérebro Gemini Flash | Free tier (~20 req/dia; limite exato no AI Studio) |
| n8n Cloud trial | 14 dias, sem cartão, até 1.000 execuções |
| n8n Cloud Starter | US$ 24/mês (US$ 20/mês anual) — 2.500 execuções, 1.600 AI credits |
| n8n Cloud Pro | US$ 60/mês (US$ 50/mês anual) — 10.000 execuções, até 9.600 AI credits |

Preços conferidos em 16 nov 2026 — confirme no presente. O custo
honesto é o seu tempo de revisão: ~5 minutos por dia lendo a planilha
e aprovando os rascunhos, contra a hora que você gastava lendo a inbox.

## Alerta n8n 3.0 — rode o Migration Report antes de atualizar

- **Beta em 27 out 2026; stable no início de dez 2026.** É a primeira
  release do n8n que pode parar silenciosamente um fluxo que funciona.
- **Upgrade sem volta.** Não há rollback de 3.x para 2.x — o único
  caminho de volta é restaurar um backup feito antes do upgrade.
- **Self-hosted passa a exigir Docker.** Instalações por npm/npx
  deixam de ser suportadas.
- **AI Agent v1 e 30+ nós legados são removidos** — incluindo Cron,
  Interval, Function e Item Lists. Um fluxo publicado que use um deles
  **nem ativa no 3.0**: continua aparecendo como publicado, mas nunca
  executa.
- O agente desta skill usa o **Tools Agent** (o AI Agent atual desde
  a versão 1.82) — está do lado seguro da linha do 3.0.

**Antes de atualizar qualquer coisa:**

1. Atualize para a última release 2.x (a stable mais recente citada é
   a **2.47.7**, de 13 nov 2026 — confirme a atual no presente).
2. Abra Settings → **Migration Report** (precisa da versão **2.39+**).
3. Faça backup completo primeiro.
4. Atualize uma instância de teste antes da produção.

## Anti-patterns

- **Dar send ao agente sem gate humano.** Um tom mal lido vira um
  e-mail enviado que você jamais escreveria. Draft-only até a
  aprovação funcionar.
- **Instrução vaga na system message.** "Classifique os e-mails" sem
  dizer o que é urgente para você produz classificação vaga — e
  urgente arquivado em silêncio.
- **Testar direto na inbox real.** Conecte o Gmail Trigger real só
  depois que os três e-mails fictícios classificarem certo.
- **Corrigir o modelo quando a instrução está errada.** Se um tipo de
  e-mail sempre sai errado, o problema está na system message.
- **Contas Google diferentes nas tools.** Gmail numa conta, Sheets
  noutra — erro de auth que parece bug do fluxo.
- **Atualizar para o 3.0 sem Migration Report.** Fluxo com nó legado
  para de executar sem avisar.
- **Nunca ler as linhas de archive.** É onde mora a falha silenciosa
  (urgente arquivado).

## Best practices

- **O agente propõe, você dispõe.** Nada sai da sua conta sem você.
- **Um agente, um trabalho.** Triagem de inbox — não transforme o
  fluxo num faz-tudo com dez tools.
- **A system message é o produto.** Invista nela: critérios de
  urgente, tom da sua voz, o que nunca enviar.
- **Planilha como auditoria.** Leia-a diariamente na primeira semana;
  depois, no mínimo semanalmente.
- **Comece pequeno e escale o raio.** Três e-mails fictícios → um dia
  com a planilha aberta → inbox real → gate humano de envio.
- **Pine a versão do n8n** no compose file; um tag sem pin pode pular
  para o 3.0 sem você querer.
- **Limite o cérebro ao necessário.** Triagem é julgamento pequeno —
  Flash no free tier basta; modelo maior é custo sem ganho aqui.

## Exemplo

```text
Gmail Trigger (e-mail novo) → AI Agent (Tools Agent) + Gemini Flash
→ classifica reply/archive/urgent → Gmail Draft (Create) + linha no Sheets
→ gate humano: Approve envia, Deny cancela e avisa o agente
Nunca: send direto sem aprovação; inbox real sem teste com 3 fictícios;
system message vaga; upgrade para 3.0 sem Migration Report
```

## Related skills

- `n8n-agentic-flows` — orquestração de agentes no n8n com MCP, guardrails e a matriz N8N vs Claude Code; esta skill é o primeiro fluxo concreto dentro daquele mapa
- `email-ops` — operação de e-mail fora do n8n
- `agent-guardrails` — gates humanos, allowlists e redlines em agentes em geral; o gate de envio aqui é um caso concreto desse padrão
- `automation-audit-ops` — auditoria de fluxos de automação (inclui n8n)
