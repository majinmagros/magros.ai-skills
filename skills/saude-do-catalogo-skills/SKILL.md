---
name: saude-do-catalogo-skills
description: "Saúde do catálogo de skills: audita o diretório de SKILL.md junto com índices, manifestos e docs gerados para achar drift de contagem, colisão de identidade, lacuna de atribuição e ponto cego de CI. Use antes de release, ao corrigir número de skills no README, ou quando catálogo e disco divergem. Triggers on \"drift do catálogo\", \"contagem de skills errada\", \"índice desatualizado\", \"catalog check\", \"saúde do catálogo\". Para nota de qualidade por skill use auditar-skills; para inventário use skill-stocktake."
---

# Saúde do Catálogo — o número no README é uma afirmação, prove

Adaptada e condensada (texto próprio) de `skill-catalog-health-check`, do
repositório [aicodedecode/awesome-muse-skills](https://github.com/aicodedecode/awesome-muse-skills)
(MIT, © 2026 Abhit Tomar), indicada no vídeo do Robson Oliveira
(https://youtu.be/Gd5FhbsXIaA).

Coleção grande de skills apodrece pelo catálogo, não pelas skills: contagem
velha no README, índice gerado editado à mão, manifesto sem a skill nova,
CI verde porque não olha onde quebrou. Esta skill audita a coerência entre
disco, gerados e docs — sem reescrever conteúdo de skill.

## Sequência de auditoria

1. **Inventário primeiro.** Liste o que existe em disco (diretórios com
   `SKILL.md`) antes de acreditar em qualquer índice. Disco é a fonte;
   índice, manifesto e README são derivados.
2. **Drift de contagem.** Compare o total real com cada número publicado
   (README, plugin/marketplace, AGENTS, docs traduzidos). Número divergente
   se corrige regenerando, não editando o derivado à mão.
3. **Paridade bidirecional do índice.** Toda skill em disco está no índice
   e todo item do índice existe em disco. Órfão dos dois lados é achado.
4. **Armadilhas de frontmatter.** `name` diferente do diretório, description
   em bloco literal (`|`) quebrando tabela, YAML que o parser do gerador lê
   diferente do parser do harness. Regenerar duas vezes tem que dar o mesmo
   resultado (idempotência); se a segunda passada muda arquivo, o gerador
   não é determinístico ou alguém editou a saída.
5. **Colisão de identidade.** Dois diretórios com mesmo `name`, trigger
   idêntico disputando o mesmo pedido, URL/legado apontando para skill
   renomeada. Colisão se resolve renomeando ou fundindo — nunca deixando o
   roteador escolher no escuro.
6. **Atribuição.** Skill adaptada sem crédito/licença da fonte é lacuna,
   mesmo com CI verde. Confira origem declarada contra o conteúdo.
7. **Ponto cego de CI.** O check valida o quê, exatamente? Se ele não
   compara contagem publicada nem paridade do índice, verde não prova nada.
   Separe erro de aviso por população (autorais vs importadas) para o
   relatório não afogar o que importa.
8. **Correção em fatias.** Um PR por classe de drift (contagem, índice,
   colisão, atribuição), preservando categorias curadas à mão. Nada de
   "limpeza gigante" misturando tudo — revisão vira carimbo.

## Regras de evidência

- Todo achado cita arquivo e valor encontrado vs esperado; sem "parece
  desatualizado".
- Saída gerada nunca se edita à mão: corrige a fonte ou o gerador e regenera.
- Antes de release, rode a auditoria e só então atualize o número público.

## Anti-padrões

- Corrigir o número no README sem regenerar os outros derivados.
- Declarar catálogo saudável porque o CI passou, sem saber o que o CI olha.
- Fundir duplicata apagando a versão com atribuição e mantendo a sem.
