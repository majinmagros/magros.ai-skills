---
name: cloud-design
description: Use quando precisar de prototipagem UI alta-fidelidade com IA — Cloud Design (`/design`) ou alternativa local-first Open Design — design system versionado, referências visuais (screenshots/URLs), canvas iterativo, export standalone HTML/CSS, PPTX, PDF e MP4 para handoff ao Cursor/Cloud Code. Limites de uso SEPARADOS do Cloud Code. Triggers: "cloud design", "protótipo ia", "design com ia", "/design command", "protótipo alta fidelidade", "design system versionado", "export html pdf handoff", "claude design". Não use para direção criativa genérica (`frontend-design-direction`, `make-interfaces-feel-better`, `taste`); Cloud Design é tool concreta com workflow próprio.
metadata:
  origin: ecc
  module: media-generation
  cost: medium
  stability: stable
  defaultInstall: false
---

# Skill: cloud-design — Prototipagem Alta-Fidelidade no Claude (Cloud Design)

**Cloud Design** é uma ferramenta do Claude (disponível nos planos Pro/Max) para criar protótipos de UI fiéis, com design system versionado, referências visuais, e export para implementação. Diferente do Cloud Code (código), o foco é **protótipo visual**.

## Quando usar

- Você precisa de **protótipos alta-fidelidade** (não wireframes) antes de codar.
- Quer **design system versionado** no projeto (cores, tipografia, componentes, spacing).
- Tem **referências visuais** (screenshots Dribbble, Landing Folio, Lapa.Ninja, URLs) e quer fidelidade.
- Precisa **iterar em linguagem natural** ("remova o blog", "mude para mobile", "use fonte do Airbnb").
- Quer **export standalone HTML/PDF** para passar ao Cursor/Cloud Code/Figma implementar.
- Quer **compartilhar link** do protótipo com o time (visualização/edição colaborativa).

Não use para:
- Direção criativa genérica / design tokens → `frontend-design-direction`, `make-interfaces-feel-better`, `taste`.
- Geração de código direta → `frontend-patterns`, `react-patterns`, Cloud Code.
- Protótipos rápidos gratuitos → Google Stitch (gratuito, menos fiel em multi-telas).

## Workflow Cloud Design

### 1. Criar projeto
- Acesse `claude.ai/design` (requer plano Pro ou Max).
- "Create project" → nome → "High fidelity" (recomendado).

### 2. Configurar Design System (opcional mas recomendado)
- Aba **Design System** → "Create new" ou anexe arquivo:
  - JSON/CSS do seu design system.
  - Arquivo `.fig` (Figma).
  - URL de design system público (ex.: Airbnb, GitHub Primer).
- Isso garante **consistência** across telas: cores, fontes, spacing, border radius, sombras.

### 3. Adicionar referências visuais
- Anexe **screenshots** (Dribbble, Landing Folio, Lapa.Ninja, seu próprio Figma).
- Cole **URLs** de sites de referência.
- O Cloud Design extrai: layout, cores, tipografia, componentes, spacing.

### 4. Prompt inicial (linguagem natural)
```
Crie a página Home de um SAS para imobiliária (venda/locação).
Use o design system do Airbnb (anexado).
Referência visual: screenshot do Dribbble "real estate dashboard".
Inclua: hero com busca, cards de imóveis, filtros, footer.
```

### 5. Iterar em linguagem natural
```
Remova os links "Ajuda", "Anúncios", "Blog" do header.
Mude o botão primário para outline.
Versão mobile: hamburger menu funcional.
Adicione animação de entrada nos cards (fade + slide up).
```

### 6. Export / Handoff

Formatos (HTML/CSS, PPTX, PDF, MP4), estrutura de output e checklist de
handoff em `references/export-formats.md`; comandos do Open Design em
`references/open-design-api.md`.

## Fluxo unificado (Cloud Design + Open Design)

1. **Brief** — linguagem natural ou template (`scripts/design-brief.ts`).
2. **Direction** — trave a direção visual (5 opções curadas ou extração de
   Figma/screenshot); `scripts/design-direction.ts`.
3. **Design** — plugin + skill + tokens `DESIGN.md` → arquivos canônicos
   (schema em `references/design-md-spec.md`).
4. **Artifact** — preview HTML/CSS real com edição dupla (clique + prompt) e
   preview mobile/desktop (`scripts/generate-artifact.ts`).
5. **Handoff** — export e continue como código real no Cursor/Codex/Code
   (`scripts/export-artifact.ts`, `scripts/handoff-engineering.ts`).

## Design-system-first (Batch 17c, #61)

One-shot prompts produzem output genérico (site de padaria = site de pizzaria).
Ensine o padrão ANTES de gerar: um design system (botão, tipografia, spacing,
radius como tokens) separa genérico de distintivo. Cloud Design 2.0 resolveu
o burn de tokens da v1, mas o direction lock continua sendo o que economiza
custo: sem sistema e sem identidade, mais iterações queimadas.

## Design-spike em side project (leva YouTube 2026-10-03)

Fonte: Claude `@claude/COJAZQM1aeQ` ("Build an App With Claude Design",
2026-10-02). Para a parte pequena que você não pensaria duas vezes (ex.:
onboarding de side project), um spike rápido com o repo conectado rende mais
que caprichar no vácuo:

1. Abra o Claude Code com o repo conectado → aba Artifacts → novo design
   pedindo para olhar o estado atual.
2. Comente o que funciona/não funciona; corrija detalhes você mesmo no editor
   e gere novas opções em cima.
3. Peça o click-through prototype, clique de verdade, e só então mande
   construir ("OK, build it").
4. Vale quando o custo do spike é menor que decidir no escuro; não vale para
   fluxos críticos (esses pedem direction lock + `DESIGN.md` primeiro).

## References

- `references/workflow.md` — pipeline de 5 estágios, template de brief, direções, edição no canvas, memória, scripts
- `references/cloud-design-features.md` — detalhes do comando `/design`
- `references/open-design-api.md` — CLI, plugins, BYOK
- `references/design-md-spec.md` — schema canônico do `DESIGN.md`
- `references/artifact-sharing.md` — compartilhamento via Anthropic Artifacts API
- `references/export-formats.md` — HTML/PPTX/PDF/MP4 e checklist de handoff

## Checklist

- [ ] Brief capturado (tipo, audiência, objetivo, restrições)
- [ ] Direção visual travada antes de gerar páginas
- [ ] Tokens `DESIGN.md` vinculados (cores, tipo, spacing, radius)
- [ ] Preview mobile (375px) + desktop (1440px) verificado
- [ ] Handoff exportado no formato que engenharia consome
