---
name: site-preparado-para-agentes
description: "Use when preparing a business site or app so AI agents can buy and use it — publish agent-readable docs on how to purchase, prices, and flows. Triggers on \"site pronto pra agentes\", \"agente comprar no meu site\", \"docs pra ia comprar\", \"agent-readable commerce\", \"llms.txt loja\"."
metadata:
  origin: ECC
---

# Site Preparado para Agentes — deixe sua loja comprável por IA

Os agentes já estão comprando por aí — e compram de quem eles conseguem
**entender**. Se o seu site/app não explica de forma legível para máquina
como comprar, o agente desiste e compra no concorrente. Esta skill deixa
seu site **agent-readable**: docs públicas de como comprar, preços e fluxos,
para o agente completar a compra sozinho.

Fonte: biragreffe, "How to use MUSE better than 99% of people"
(`8ACiLH3M_A0`, 2026-12-03).

## Quando usar (gatilhos)

- "Quero que agentes comprem no meu site"
- "Prepara minha loja pra IA"
- "O Muse não consegue comprar no meu site"
- "Docs pra agente entender meu produto"

## 1. O que o agente precisa encontrar (checklist)

| Item | Onde | Conteúdo |
|---|---|---|
| Catálogo legível | Página pública ou `/llms.txt` | Produtos/serviços, preços, variações, disponibilidade |
| Como comprar | Doc pública (ex.: `/como-comprar.md`) | Passo a passo: escolher → carrinho → pagamento → entrega |
| Pagamento | Mesma doc | Métodos aceitos, parcelamento, prazo de confirmação |
| Entrega/prazo | Mesma doc | Regiões atendidas, prazo, frete |
| Contato e fallback | Mesma doc | E-mail/WhatsApp para quando o fluxo travar |
| Termos | Página pública | Troca, devolução, garantia, cancelamento |

Regra: se um humano precisa clicar 5x para descobrir o preço, o agente
também não vai descobrir. Preço visível em texto, não só em imagem.

## 2. Fluxo de preparação

1. **Teste como agente**: peça ao Muse (ou outro agente) para comprar
   seu produto mais vendido, sem ajuda sua. Anote onde ele travou.
2. **Escreva a doc**: 1 página, texto simples, com os 6 itens do checklist.
   Sem marketing — o agente precisa de instrução, não de slogan.
3. **Publique em URL estável**: `/como-comprar` ou `/llms.txt` na raiz.
   Link a doc no rodapé e no `robots.txt` (não bloqueie crawlers de IA
   nessa página).
4. **Teste de novo**: o mesmo pedido de compra, agora com a doc no ar.
   Comprou sem travar? Pronto. Travou? Volte ao passo 2 com o ponto
   exato da trava.
5. **Mantenha atualizado**: preço ou fluxo mudou → doc muda no mesmo dia.
   Doc desatualizada é pior que doc ausente: o agente compra errado.

## 3. Guardrails

- **Sem dado sensível na doc**: nada de chaves de API, credencial de
  admin, preço interno ou margem.
- **Checkout humano continua existindo**: a doc serve o agente; o
  cliente humano usa o fluxo normal. Não quebre um para servir o outro.
- **Confirmação de pagamento**: compra por agente sempre gera pedido +
  confirmação rastreável (nº do pedido, e-mail). Sem confirmação, não
  houve compra.
- **Limite de valor**: defina um teto por pedido via agente; acima dele,
  o agente pede aprovação humana antes de fechar.
- **Não invente padrão**: não existe um formato universal obrigatório;
  o que importa é estar público, estável e em texto — não em imagem.

## Exemplo

```text
Antes: agente tenta comprar → preço só em imagem → desiste
Depois: /como-comprar.md publica preço, frete e passo a passo
Agente: lê a doc → monta o carrinho → confirma o valor com o dono →
fecha o pedido #4821 com confirmação por e-mail.
```

## Skills relacionadas

- `agent-commerce-interface` — interface de comércio para agentes (protocolo)
- `muse-assistente-pessoal` — o outro lado: o agente que compra
- `muse-orcamentos` — o agente pedindo orçamentos por e-mail
- `agent-payment-x402` — pagamento por agente (protocolo x402)
