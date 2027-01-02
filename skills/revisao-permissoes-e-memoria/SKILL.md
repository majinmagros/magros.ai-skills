---
name: revisao-permissoes-e-memoria
description: Use for a periodic one-minute hygiene review of a personal AI assistant — connectors set to always-allow, allowed sites, active scheduled tasks/watches, publicly shared Space links, and what the assistant remembers about the user. Catches the three classic exposures: "always allow" granted by one tap, a shared link anyone can open, and assuming deleting a chat deletes memory. Triggers on "revisa minhas permissões", "o que você lembra de mim", "auditoria do assistente", "sempre permitir", "tirar do ar", "esquece isso". Non-triggers: designing agent security/prompt-injection defenses (agent-guardrails), dev harness/MCP setup audit (workspace-surface-audit).
---

# Skill: Revisão de permissões e memória — o minuto que evita exposição

Assistente pessoal acumula acesso em silêncio: um toque em
"sempre permitir", um link compartilhado, uma preferência
guardada. Nada disso é erro na hora — vira erro quando ninguém
revisa. A revisão é curta de propósito: se levar uma hora,
ninguém faz.

## Os três erros que ela caça

1. **"Sempre permitir" de um toque só.** Parece valer para aquela
   ação, mas libera aquele tipo de ação no serviço inteiro, e o
   assistente não pergunta de novo. Padrão seguro: permitir uma
   vez ou só para esta tarefa; conector sensível (e-mail, agenda)
   em "sempre perguntar".
2. **Espaço publicado com dados pessoais.** Link compartilhado
   abre para quem tiver o link, mesmo sem conta. Para dividir
   com uma pessoa, convidar colaborador; link público só para o
   que é público de verdade. Publicou sem querer: tirar do ar.
3. **Achar que apagar a conversa apaga tudo.** Memória é outra
   camada: o assistente pode continuar lembrando do que aprendeu
   ali. Esquecer é pedido explícito ("esqueça tudo sobre isso");
   zerar tudo é reset de dados, irreversível — só com certeza.

## A revisão de um minuto (checklist)

- [ ] **Permissões:** conectores em "sempre permitir" — algum
      deveria voltar a perguntar? Sites permitidos — reconhece
      todos? Remove o que não reconhecer.
- [ ] **Tarefas ativas:** agendamentos e vigias ligados — cancela
      o que não usa mais (vigia morta consome cota e gera ruído).
- [ ] **Espaços compartilhados:** algum link público com dado que
      não era para ser público? Tira do ar ou troca por convite.
- [ ] **Memória:** lê o que está guardado sobre o dono — corrige
      o errado, apaga o que o assistente não precisa saber
      (preferência boba pode ficar; dado sensível, não).

## Cadência

Mensal, ou depois de qualquer lote de aprovações/aprovações em
sequência — é aí que o "sempre permitir" escapa. Relate só o que
mudou e o que precisa de decisão; revisão que vira relatório
longo não se repete.
