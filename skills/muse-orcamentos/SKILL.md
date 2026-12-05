---
name: muse-orcamentos
description: "Use when asking the agent to request quotes by e-mail — project description, price range and region, then collect and compare the quotes in a list. Triggers on \"pede orçamentos\", \"solicita orçamentos\", \"orçamento móveis planejados\", \"cotar preço por e-mail\", \"compara orçamentos\"."
metadata:
  origin: ECC
---

# Muse Orçamentos — pedir cotações por e-mail via agente

O agente pede orçamentos por e-mail no seu lugar: você descreve o projeto,
a faixa de preço e a região; ele encontra fornecedores, envia os pedidos e
te devolve uma lista comparável.

Fonte: biragreffe, "How to use MUSE better than 99% of people"
(`8ACiLH3M_A0`, 2026-12-03).

## Quando usar (gatilhos)

- "Solicita orçamentos de móveis planejados"
- "Pede orçamento pra reformar a cozinha"
- "Cota esse serviço em 3 fornecedores da minha região"
- "Me traz uma lista de orçamentos"

## 1. O que informar (brief mínimo)

Sem esses 4 itens o fornecedor não responde — ou responde pedindo tudo de novo:

1. **O que é**: descrição do projeto/serviço (ex.: "móveis planejados
   para cozinha de 12 m², armários + bancada").
2. **Faixa de preço**: quanto você pretende gastar (ex.: "entre R$ 8 mil
   e R$ 15 mil"). Sem faixa, o orçamento vem fora da realidade.
3. **Região**: cidade/bairro e raio aceitável (ex.: "São Paulo, Zona Sul").
4. **Prazo e contato**: quando precisa e por onde responder (seu e-mail
   via Muse Mail ou o e-mail do Muse).

## 2. Fluxo

1. **Encontre os fornecedores**: busque 3–5 empresas da região
   (site, Instagram, Google Maps). Registre nome + e-mail + fonte.
2. **Envie o pedido**: um e-mail por fornecedor, com os 4 itens do brief
   e pedido explícito de prazo de resposta (ex.: 3 dias úteis).
   Use o e-mail do agente (Muse Mail) quando disponível.
3. **Acompanhe**: se não responder em 3 dias úteis, 1 follow-up curto.
   Sem resposta após o follow-up, descarte e registre.
4. **Compare em tabela**: fornecedor | valor | prazo | o que inclui |
   garantia | observações. Não aceite "a combinar" como valor.
5. **Entregue a lista**: o usuário escolhe; o agente não fecha negócio
   sem aprovação explícita.

## 3. Guardrails

- **Nunca feche sem aprovar**: o agente coleta e compara; contratar,
  pagar sinal ou assinar é decisão humana.
- **Preço sem escopo é armadilha**: se o orçamento não detalha o que
  inclui, peça o detalhamento antes de comparar.
- **Não compartilhe dados sensíveis**: endereço exato, CPF, dados
  bancários não vão no e-mail de cotação.
- **Disponibilidade**: o envio via e-mail do próprio Muse (Muse Mail)
  **não estava disponível no Brasil** na gravação do vídeo (2026-12-03).
  Se indisponível, envie da sua conta conectada e registre de onde saiu.

## Exemplo

```text
Você: "solicita orçamentos de móveis planejados pra minha cozinha,
faixa de R$ 8 a 15 mil, Zona Sul de São Paulo"
Muse: encontra 4 marcenarias → envia o brief → em 3 dias te entrega:
  Marcenaria A | R$ 12.500 | 30 dias | inclui bancada + frete | garantia 2 anos
  Marcenaria B | R$ 9.800  | 45 dias | sem bancada           | garantia 1 ano
  ...
Você escolhe; o agente não contrata sozinho.
```

## Skills relacionadas

- `muse-assistente-pessoal` — playbook geral do Muse B2C
- `email-ops` — triagem, rascunho e verificação de envio
- `agente-revisor-leve` — revisar o brief e a tabela final antes de enviar
