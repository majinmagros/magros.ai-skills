---
name: ai-tutor-system
description: Use when building AI tutor systems for personalized learning — adaptive curriculum, multimodal lessons (text/image/audio/video), visual 2D/3D flows (mindmap, quiz, concept city), Feynman technique exercises, spaced repetition flashcards (SM-2/FSRS), progress tracking, multi-tutor domains. Triggers on "tutor ia", "aprender com ia", "aprender qualquer assunto", "fluxo 2d", "fluxo 3d", "cidade de conceitos", "mindmap tutor", "concept city", "currículo adaptativo", "repetição espaçada", "flashcards ia", "técnica feynman", "notebooklm tutor", "estudar com ia", "universidade ia", "ai tutor", "spaced repetition", "anki automation".
metadata:
  origin: ECC
  module: agentic-patterns
  cost: medium
  stability: beta
  defaultInstall: false
---

# Skill: ai-tutor-system — AI Tutor Personalizado Multimodal

Pipeline completo para criar sistemas de tutoria IA que combinam:
- **Nivelamento inicial** → currículo adaptativo por objetivo/tempo
- **Aulas multimodais** → texto + imagens didáticas + podcasts + vídeos (via NotebookLM)
- **Fluxos visuais 2D/3D** → mindmap + quiz (NotebookLM) + diagrama Mermaid + cidade de conceitos 3D opcional (via threejs-scene-composer)
- **Prática ativa** → exercícios Feynman (explicar de volta) + validação do agente
- **Memória de longo prazo** → flashcards (Anki Connect) + repetição espaçada (FSRS/SM-2)
- **Progress tracking** → dashboard de tópicos dominados/fracos + revisão agendada
- **Multi-tutor** → pastas isoladas por domínio (cybersec, idiomas, programação, etc.)
- **Harness-agnóstico** → funciona com Cloud Code, Codex, Antigravity, OpenRouter

---

## Validação Oficial (obrigatória antes de materializar)

| Claim | Status | Fonte |
|---|---|---|
| NotebookLM API: podcast generation (audio artifacts) | PASS: Confirmado | `notebooklm-py` (`/teng-lin/notebooklm-py`), `client.artifacts.generate_audio` |
| NotebookLM API: mindmap generation (fluxo 2D) | PASS: Confirmado | `notebooklm-py` (`/teng-lin/notebooklm-py`), `client.artifacts.generate_mind_map` + `download_mind_map` |
| NotebookLM API: quiz generation (fluxo 2D) | PASS: Confirmado | `notebooklm-py` (`/teng-lin/notebooklm-py`), `client.artifacts.generate_quiz` + `download_quiz` |
| Anki Connect API: addNotes programmatic | PASS: Confirmado | `Anki-Connect` (`/websites/git_sr_ht_foosoft_anki-connect`), `addNotes` endpoint |
| FSRS Algorithm: TypeScript scheduler | PASS: Confirmado | `ts-fsrs` (`/open-spaced-repetition/ts-fsrs`), `fsrs()`, `createEmptyCard`, `Rating.Good` |
| Qwen3-TTS: voice clone 3s reference audio | PASS: Confirmado | `Qwen3-TTS` (`/qwenlm/qwen3-tts`), `generate_voice_clone(ref_audio, ref_text)` |
| Cloud Code / Codex / Antigravity agent configs |  Verificar | Configs locais (`.claude/agents/`, `.codex/agents/`) |

---

## Quando usar

- "Quero um tutor IA para aprender X"
- "Crie um sistema de repetição espaçada com flashcards"
- "Transforme PDFs em aulas com podcasts e exercícios"
- "Aprender qualquer assunto com agente + fluxo visual 2D e 3D"
- "Gerar mindmap/quiz de uma aula e visualizar como cidade de conceitos 3D"
- "Aplicar técnica Feynman com validação de IA"
- "Dashboard de progresso de aprendizado com revisão agendada"
- "Múltiplos tutores por domínio (cybersec, alemão, python)"

---

## Pipeline (8 etapas)

```
┌─────────────┐    ┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│ 1. SETUP    │───│ 2. CURRÍCULO│───│ 3. AULAS    │───│ 4. FEYNMAN  │
│ Nivelamento │    │ Adaptativo  │    │ Multimodais │    │ Explicação  │
└─────────────┘    └─────────────┘    └─────────────┘    └─────────────┘
                                                                    │
┌─────────────┐    ┌─────────────┐    ┌─────────────┐    ┌─────────▼────┐
│ 8. MULTI-   │───│ 7. PROGRESS │───│ 6. FLASHCARDS│───│ 5. ANKI     │
│ TUTOR       │    │ TRACKING    │    │ (FSRS/SM-2) │    │ CONNECT     │
└─────────────┘    └─────────────┘    └─────────────┘    └─────────────┘
```

Detalhe 2D/3D: ver `references/pipeline.md` Etapas 3b-3c (mindmap/quiz via NotebookLM, cidade 3D via `threejs-scene-composer`).

---

## Etapa 1: SETUP — Nivelamento Inicial

## Modo tour-apresentacao (leva YouTube rodada 9)

Sobre o modo cidade-3D/mindmap: camada de apresentacao guiada por ilha (progressao, velocidade, edges de fluxo 3D, nota ELI12 por no). Tour nao e exploracao livre: tour tem roteiro, checkpoint e quiz por ilha.

## Modo light speed learning (leva YouTube 2026-10-15)

Fonte: Maestros da IA `@maestrosdaia/oDKKrBzMe2g` ("Como Aprender Qualquer Coisa 10x Mais Rápido Usando IA", 2026-10-08). Leitura dinâmica aplicada: 1 conceito a fundo em 2–5 min com retenção.

- **4 slides por conceito**: (1) definição + analogia + exemplos práticos; (2) vídeo narrado nó a nó (diagrama + TTS, ex. 11 Labs/clone de voz); (3) imagem ilustrativa gerada; (4) exame oral de 3 perguntas.
- **Conversacional**: dúvida a qualquer momento após o slide 1; comando "fique quietinho" pausa o fluxo.
- **Exame**: 3 certas = aprovado; errou = continua ensinando, corrige, follow-up, mostra gabarito e deixa refazer.
- **Latência escondida**: gera vídeo (~16–18s) e imagens em background enquanto você lê o slide 1; resposta por voz suportada.
- **Harness-agnóstico**: Claude Code, Codex, Cursor, DeepSeek, Pi, Hermes. Casos: entender um conceito rápido antes de reunião/vídeo/relatório.
