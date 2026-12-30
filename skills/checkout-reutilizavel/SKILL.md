---
name: checkout-reutilizavel
description: "Checkout hospedado que muitos compradores podem reusar: casa o produto do provedor com o formato da compra, verifica limite de cliente único na documentação antes de instruir e só mostra botão quando URL real prova que o segundo comprador paga. Use ao ligar botão de pagar, link de pagamento ou página hospedada, ou quando checkout funcionou uma vez e parou. Triggers on \"checkout\", \"link de pagamento\", \"botão de pagar\", \"payment link\", \"página de pagamento\". Para webhook de confirmação use stripe-webhook-handler."
---

# Checkout Reutilizável — funcionar uma vez não é checkout de site

Adaptada (texto próprio) de `reusable-checkout-setup`, do repositório
[aicodedecode/awesome-muse-skills](https://github.com/aicodedecode/awesome-muse-skills)
(MIT, © 2026 Abhit Tomar), indicada no vídeo do Robson Oliveira
(https://youtu.be/Gd5FhbsXIaA).

A armadilha clássica: o "link de pagamento" do provedor aceita um cliente só.
O primeiro comprador esgota o link e todo o resto cai numa página fechada —
com o botão no ar anunciando preço.

## Quando usar

- Botão de pagar de preço fixo (tier, produto, doação com valor).
- Escolha entre link de pagamento, página hospedada e checkout integrado.
- Checkout que vendeu uma vez e depois parou de aceitar.

## Fluxo

### 1. Formato da compra antes do produto

Um cliente nomeado pagando uma vez, muitos estranhos no mesmo preço e
assinatura são três formatos; o provedor vende um produto para cada. Trate
tudo chamado "payment link" como suspeito para botão público até a
documentação provar o contrário (ex.: no Razorpay, link é de cliente único;
o reusável é Payment Pages).

Leia a doc/FAQ do produto exato antes de recomendar: reuso, limite de
cliente único, expiração, o que o segundo comprador vê. Verifique do mesmo
jeito campos obrigatórios, campos customizados, valor fixo vs digitado,
moeda e elegibilidade internacional — texto do site prometendo moeda que a
conta não cobra é checkout quebrado.

### 2. Instruir e ligar só depois de verificar

- Passo de criação só para o produto verificado, um item por tier, com os
  campos exatos de que o site depende (e-mail obrigatório, campo que o
  pedido precisa carregar).
- Botão escondido/desabilitado até a URL real chegar e abrir no tier, valor
  e campos certos. Nunca botão apontando para link de uso único, de teste
  ou URL chutada.
- Faltou um dado do dashboard de que o passo depende: peça print ou valor
  exato, e ajuste o texto do site ao que a conta realmente cobra.
- Doc contradisse a instrução dada: corrija em aberto na mesma mensagem,
  nomeando o produto a parar de criar e o substituto.

### 3. Provar que o segundo comprador paga

- Abra cada URL pronta e confirme tier, valor, moeda e campos obrigatórios
  antes de chamar de "no ar".
- Confirme na doc ou no estado do dashboard que a mesma URL continua
  aceitando depois de um pagamento.
- Relate o que foi verificado e o que só o primeiro pagamento real prova
  (webhook, liberação de acesso) — sem declarar o fluxo inteiro pronto.
- Enquanto não verificado, mantenha alternativa (e-mail/mensagem) ao lado
  do botão. Acesso automático pede checkout completo com webhook.

## Anti-padrões

- Ligar o primeiro link que o dashboard oferece sem checar quem paga duas vezes.
- Anunciar preço em moeda que a conta não liquida.
- Chamar de "live" a partir do print do formulário de criação, sem abrir a
  página do comprador.
