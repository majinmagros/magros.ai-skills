---
name: supabase-pro
description: "Backend com Supabase sem expor o banco: Postgres, Auth, Storage e Row Level Security (RLS) como camada de autorização. Use ao criar app/sistema no Supabase, desenhar tabelas e policies, login (e-mail, OAuth, magic link), upload de arquivos, realtime ou preparar produção. Triggers on \"supabase\", \"RLS\", \"row level security\", \"auth.uid\", \"bucket\", \"service role\". Para padrões gerais de Postgres use postgres-patterns; para migrations use database-migrations."
---

# Supabase Pro — RLS é a autorização, não um detalhe

Adaptada (texto próprio) de `supabase-pro`, do repositório
[aicodedecode/awesome-muse-skills](https://github.com/aicodedecode/awesome-muse-skills)
(MIT, © 2026 Abhit Tomar), indicada no vídeo do Robson Oliveira
(https://youtu.be/Gd5FhbsXIaA).

Supabase é Postgres com Auth, Storage, Edge Functions e APIs geradas. O cliente
fala direto com o banco — por isso quem autoriza é o banco, via RLS. App
"funcionando" sem RLS é banco aberto com interface bonita.

## Quando usar

- Modelar tabelas e policies de um projeto Supabase.
- Login com Supabase Auth e perfil do usuário.
- Uploads em Storage com isolamento por usuário.
- Realtime ou Edge Functions; ida para produção (backup, pooling, migrations).

## Conceitos que mandam

**RLS em toda tabela exposta ao cliente.** `ENABLE ROW LEVEL SECURITY` + policy
por operação (`SELECT`/`INSERT`/`UPDATE`/`DELETE`). RLS ligada sem policy nega
tudo — fail-closed, que é o padrão certo. Policies combinam com OR: uma policy
larga demais vaza o que as outras protegem.

```sql
CREATE POLICY "usuario le o proprio perfil"
  ON profiles FOR SELECT
  USING (auth.uid() = id);
```

`USING` decide visibilidade; `WITH CHECK` valida escrita. `auth.uid()` vem do
JWT; claims extras (papel, tenant) entram via hooks.

**Service-role ignora RLS.** É chave de servidor, nunca de cliente: fora de
bundle frontend, fora de repo público. Vazou, rotaciona na hora.

**Storage segue o mesmo modelo.** Bucket privado + policy sobre
`storage.objects`, caminho `<user_id>/<arquivo>` e policy pelo prefixo. Acesso
temporário = URL assinada gerada no servidor, não bucket público.

**Realtime é replicação lógica com RLS.** O cliente só recebe linha que a
policy deixa ver. Ligue por tabela, de propósito; tabela de alto giro
transmite para todo assinante — filtre canal e escopo.

## Fluxo

1. Modele no Postgres primeiro (tabelas, chaves, constraints).
2. Ligue RLS antes do código do app; policy operação a operação; teste
   consultando como usuários diferentes (troca de JWT / "run as").
3. Auth: provedores, URLs de redirect, templates; `profiles` ligada a
   `auth.users.id` com trigger no cadastro.
4. Storage privado com policy por prefixo; URL assinada no servidor.
5. Segredo e efeito colateral (pagamento, e-mail, terceiro) em Edge Function.
6. Produção: migrations versionadas via CLI (`supabase db diff` → revisar →
   `supabase db push`), backup/PITR ligado, pooler (Supavisor) para
   serverless ou muitas conexões.

## Anti-padrões

- Tabela sem RLS em produção (o dashboard avisa; audite `pg_tables.rowsecurity`).
- `USING (true)` em escrita — equivale a sem segurança.
- Service-role no frontend ou commitada.
- Migration clicada no dashboard sem histórico — ambientes divergem.
- N+1 pelo client JS com relações aninhadas; confira a query no painel de
  performance antes de culpar o banco.
