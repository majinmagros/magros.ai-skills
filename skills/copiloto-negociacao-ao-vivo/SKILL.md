---
name: copiloto-negociacao-ao-vivo
description: "Copiloto de negociação em tempo real: você fala com a operadora, banco ou seguradora e o agente sugere a próxima frase, lê a oferta e segura seu limite. Use ao renegociar internet, telefone, plano de saúde, tarifa bancária, assinatura ou qualquer retenção/cancelamento. Triggers on \"negociar conta\", \"ligar pra operadora\", \"cancelar internet\", \"retenção\", \"desconto na fatura\", \"copiloto de negociação\". Para o agente ligar sozinho use muse-ligacoes-ia; aqui quem fala é você."
---

# Copiloto de negociação ao vivo — você fala, o agente sussurra

Inspirada no caso de Patrick Reagan (agente ouvindo a ligação de retenção e
sugerindo respostas; oferta caiu pela metade em ~1 minuto), contado no vídeo
"As Pessoas Estão Fazendo Coisas IMPOSSÍVEIS com o Claude (15 Exemplos)",
Maestros da IA (https://youtu.be/fFA3_jUOYwQ).

A vantagem não é "falar bonito": é chegar com números, limite e alternativa
prontos, e não decidir sob pressão enquanto o atendente espera.

## Antes da ligação (brief de 1 página)

1. **Situação**: plano atual, valor, desde quando, fidelidade/multa, uso real.
2. **Alternativa real**: concorrente com preço e condições verificados hoje.
   Sem alternativa de verdade, não blefe — negocie prazo, upgrade ou isenção.
3. **Limites escritos**: preço-alvo, teto aceitável, o que você aceita em troca
   (fidelidade nova só com desconto que pague a multa potencial).
4. **Três perguntas do pedido**: o que quero, o que já tenho, como sei que
   funcionou (valor final na fatura, não promessa verbal).

## Durante

- Agente recebe transcrição/resumo do que o atendente disse e devolve **uma
  frase curta** por vez, pronta pra ler. Nada de textão enquanto a linha espera.
- Silêncio é ferramenta: depois de pedir, cale. Quem fala primeiro cede.
- Toda oferta vira conta na hora: valor mensal × meses de fidelidade + taxas
  de instalação/equipamento, comparada com a alternativa. Desconto de 3 meses
  em contrato de 12 é outro número.
- Frases que funcionam: "Qual o melhor que você consegue fazer pra eu ficar?",
  "Isso ainda fica acima do concorrente em R$ X", "Se fechar nesse valor, eu
  aceito agora", "Preciso do número do protocolo e da oferta por escrito".
- Se empurrar produto que você não pediu, volte ao número: "Só o plano atual,
  mais barato. Quanto fica?"

## Fechamento

- Repita em voz alta: valor, duração do desconto, fidelidade, data de início.
- Exija protocolo e confirmação por e-mail/SMS/app antes de desligar.
- Anote data pra conferir a próxima fatura; oferta que não aparece na fatura
  não existiu — aí é reclamação com protocolo (Anatel/Procon/consumidor.gov.br
  no Brasil).

## Limites

- Nunca invente concorrente, doença, mudança ou ameaça que não vai cumprir.
- Gravar ligação: siga a lei local e avise se exigido; transcrição pra uso
  próprio do resumo é o padrão seguro.
- Dados sensíveis (senha, token, código SMS) nunca entram na conversa nem no
  agente — atendente legítimo não pede isso.
