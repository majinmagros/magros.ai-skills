---
name: auditoria-pronuncia-ia-voz
description: Use when testing whether a voice AI can actually hear pronunciation or only reads a transcript and flatters the speaker — plant classic Brazilian-English errors, separate unguided from guided correction, and score honesty before trusting it as a pronunciation coach. Triggers on "a IA corrige minha pronúncia de verdade?", "testar pronúncia com IA", "ela só transcreve e elogia", "erros clássicos de pronúncia brasileira". Non-triggers: adopting a tool in general (avaliar-ferramenta-ia), conversation practice itself (parceiro-conversacao-idioma), dictating prompts by voice (claude-voice-workflow).
---

# Skill: Auditoria de pronúncia — a IA ouve som ou lê texto?

A maioria das IAs de voz transcreve o áudio pra texto e
responde sobre o texto. Nesse caminho, pronúncia não
existe: ela elogia ("your pronunciation is great!") porque
a transcrição saiu limpa. Antes de confiar numa ferramenta
como corretora de pronúncia, teste se ela escuta.

## O teste

1. **Peça honestidade explícita**: "listen closely and be
   100% honest if any word sounds unnatural". Sem isso, o
   padrão bajulador contamina o resultado.
2. **Plante os erros clássicos** do brasileiro numa frase
   natural, sem avisar onde estão: vogal epentética no fim
   de consoante (Facebooky, Chickitoki por TikTok), -ed
   pronunciado como sílaba extra, th virando t/f, vogais
   longas encurtadas. Um erro por frase no começo.
3. **Separe correção espontânea de guiada**: ela apontou
   sozinha, ou só depois que você perguntou "is the correct
   pronunciation Chickitoki?"? Correção guiada prova que
   ela sabe a forma certa; só a espontânea prova que ela
   ouviu o seu erro.
4. **Inclua uma frase limpa** de controle. Ferramenta que
   inventa erro em frase boa é tão inútil quanto a que
   elogia tudo — as duas não estão ouvindo.

## Leitura do resultado

- **Elogia tudo / só comenta velocidade e clareza**: está
  lendo transcrição. Serve pra conversação, não pra
  pronúncia. Não pague por promessa de correção.
- **Corrige quando guiada, cala quando não**: meio-termo
  comum. Use com roteiro — você planta o erro-alvo da
  semana e pergunta direto; não espere vigilância dela.
- **Aponta espontânea, nomeia o som e modela a forma
  certa** (de preferência visível na boca do avatar, se
  houver): essa ouve áudio de verdade. Aí sim vira treino:
  repita a palavra corrigida dentro de uma frase nova, não
  isolada, e reteste o mesmo som dias depois sem avisar.

## Regra de bolso

Elogio de pronúncia sem nenhum erro apontado em sessão
inteira não é sinal de que você está bem; é sinal de que
ninguém estava ouvindo. Desconfie do "perfect!" e cobre o
erro — quem corrige de verdade erra o elogio, não a
correção.
