---
name: analise-concorrentes
description: Use when researching what competitors are running — ads, funnels, offers, hooks, landing pages. Triggers on "analisa concorrentes", "o que os concorrentes estão fazendo", "Facebook Ads Library", "estratégia do concorrente", "pesquisa de mercado", "benchmark". Delivers a structured competitive report.
---

# Skill: Analise-concorrentes — o que o concorrente faz hoje

Levanta o que os concorrentes do nicho estão rodando AGORA (anúncios, ofertas,
funis, hooks, credibilidade) e vira relatório acionável. Não é opinião:
é leitura de dados públicos.

## Quando usar (gatilhos)

- "Analisa o que os concorrentes estão rodando"
- "O que o nicho X está anunciando agora?"
- "Quero benchmark de ofertas do mercado"
- "Extrai os hooks dos anúncios do concorrente Y"
- "Relatório da Ads Library + landing pages"

## Exemplo

Uma linha por achado, sempre com fonte:

```
Concorrente: X | Formato: UGC 9:16 | Hook: "pare de..." | Oferta: tripwire R$27 | Fonte: <link Ads Library>
```

## 1. Fontes primárias

- **Meta Ads Library** (facebook.com/ads/library) — anúncios ativos por
  anunciante: criativos, formatos, CTA, páginas de destino.
- **Landing pages dos concorrentes** — extrair: headline, oferta, prova social,
  estrutura do funil, preço/entry offer, high-ticket.
- **Pesquisa social** (`pesquisa-social`) para sentimento/reputação.

## 2. O que extrair

| Bloco | Pergunta |
|---|---|
| **Formatos** | Vídeo talking-head, estático, carrossel, UGC? |
| **Hooks** | Primeiros 3s / headline — o que captura atenção |
| **Oferta** | Lead magnet grátis, tripwire (produto físico 10x), curso, high-ticket |
| **Funil** | Sequência: inscrito → leitor → membro da comunidade → venda cara |
| **Credibilidade** | Recordes, avaliações (ex.: 4.9 Amazon), autoridade |
| **Insights** | Padrões: volume > perfeição criativa, produto físico atrai mais que PDF, etc. |

## 3. Processo

1. Liste os concorrentes-alvo e as plataformas (Ads Library, landing pages).
2. Varra criativos + analise cada landing page.
3. Monte relatório estruturado (tabela acima) + insights.
4. Idiomas: se o usuário quiser, gere tudo em PT (uma linha de prompt ajusta).
5. Cite fontes (link do anúncio/página) — não invente dado de concorrente.

## 4. Regra

- Foco em EVIDÊNCIA (anúncios ativos, páginas públicas), não em achismo sobre
  a estratégia do concorrente.

## 5. Fluxo completo: do anúncio ao anúncio parecido (leva YouTube 2026-12-03)

Fonte: biragreffe, "How to use MUSE better than 99% of people"
(`8ACiLH3M_A0`): garimpar anúncios de hamburguerias em Alphaville na
Ads Library, pegar os mais longevos, jogar numa planilha e criar um
anúncio parecido com as imagens do seu site. Este é o fluxo fim-a-fim
que a seção 3 alimenta.

1. **Garimpe por região + nicho**: na Meta Ads Library, filtre por
   anunciante da região (ex.: "hamburguerias em Alphaville") e liste
   os anúncios ativos com link, formato e data de início.
2. **Longevidade = sinal de performance**: anúncio rodando há meses
   provavelmente dá resultado — anunciante não sustenta criativo que
   não vende. Ordene por tempo no ar (mais longevo primeiro) e marque
   os top 5.
3. **Planilha**: uma linha por anúncio — concorrente | link | formato |
   hook | oferta | tempo no ar | observações. A planilha é o entregável;
   sem ela, a pesquisa evapora.
4. **Infira performance**: sem acesso aos números deles, use proxies —
   tempo no ar, variações do mesmo criativo (indica teste vencedor),
   comentários/engajamento visível. Registre a inferência como
   inferência, nunca como dado.
5. **Crie o seu parecido**: a partir do hook/oferta vencedor, crie um
   anúncio seu usando **as imagens do seu próprio site** (não copie o
   criativo do concorrente — copie a estrutura: hook + oferta + formato).
   Rode por `ads-creative-factory` ou `marketing-campaign` e valide
   com `agente-revisor-leve` antes de publicar.

### Regra
- Longevo ≠ garantido: valide com 1 teste pequeno antes de escalar o
  orçamento no anúncio inspirado no concorrente.
