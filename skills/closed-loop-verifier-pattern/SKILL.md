---
name: closed-loop-verifier-pattern
description: Use when implementing closed-loop agent verification — deployed app behaving is the ONLY signal that closes the loop; runtime verifiers drive live app; mocks prove nothing. Triggers on "closed loop verifier", "deployed app verification", "runtime verification", "not mocks", "screenshot driven testing", "TestSprite", "testsprite cli", "verificador de app deployed".
metadata:
  origin: ECC
  source_docs:
    - https://github.com/testsprite/testsprite-cli
    - https://playwright.dev
    - https://pptr.dev
  video_source: "EIiXhCaZ4rw - I Mathematically CALCULATED the worth of Codex & Claude Code PLANS (AI Code King)"
  related_skills:
    - loop-design-check
    - verification-loop
    - gan-style-harness
    - agent-guardrails
    - outcome-rubric-verification
---

# Skill: closed-loop-verifier-pattern — O Único Sinal que Fecha o Loop

> **"A green run on the agent's own machine proves nothing. The one signal that actually closes the loop: the deployed thing behaving for a real user."** — AI Code King

Runtime verifiers (TestSprite, Playwright, Puppeteer) drive o **app deployed como usuário real**, capturam screenshot de falha, permitem patch + rerun. Implementação em `references/implementation.md`.

## Quando usar

- Você tem **agent loops** que precisam de verificação real (não mocks)
- Quer provar que **checkout flow, forms, navigation, auth** funcionam de verdade
- Precisa de **screenshot-driven debugging**: ver exatamente o que usuário vê
- Quer **auto-patch + rerun** quando verifier detecta falha
- Está construindo **gan-harness** com verificação de runtime
- Precisa eliminar "green on mocks, broken in prod"

## Quando NÃO usar

- Testes unitários/integração tradicionais → use pytest/Jest/Vitest
- Visual regression only → use Playwright/Percy/Chromatic
- Load/performance testing → use k6/Locust
- Mock-based testing é suficiente → use testing library padrão
- Verificação design-time → use `verification-loop`, `loop-design-check`

## Validação Oficial (2026-09-09)

| Claim | Status | Fonte |
|---|---|---|
| CLI: `npm install -g @testsprite/testsprite-cli` | PASS: | npm registry |
| `testsprite setup` + `testsprite auth status` | PASS: | docs testsprite |
| Drive live app como usuário real, screenshot de falha | PASS: | Vídeo + docs |
| Open source Apache 2.0; Node 20.19+/22.13+/24+ | PASS: | GitHub + docs |

## Instalação e Setup (TestSprite)

```bash
node --version  # >= 20.19 || >= 22.13 || >= 24
npm install -g @testsprite/testsprite-cli
testsprite setup   # cola API key do dashboard (mostra uma vez só)
testsprite auth status  # → Connected: true
```

Alternativa sem dependência extra: `PlaywrightVerifier` em `references/implementation.md` (drive live app com `npx playwright test`).

---

## Conceito Central

```
TRADICIONAL (quebrado):  Generate → Test (mocks) → Pass (green) → Deploy
CLOSED-LOOP (correto):   Generate → Deploy (real) → Verify (real) → PASS (real)
                                                          ↓ FAIL
                                              screenshot + patch → rerun
```

`ClosedLoopAgent.run()`: generate (informado por falhas anteriores) → deploy real → verifier drive o app → PASS? ship : captura falha para a próxima iteração. Ver `references/implementation.md` (`RuntimeVerifier` ABC, `ClosedLoopAgent`, `TestSpriteVerifier`, `PlaywrightVerifier`, specs prontas de checkout/auth/form, config GAN).

```bash
# Como eval-mode no gan-harness:
/gan-build "build checkout flow" --eval-mode testsprite \
  --eval-config testsprite.config.json --max-iterations 5 --pass-threshold 1.0
```

---

## Anti-Patterns

- **Verificar local, shipar sem deploy real** — green em mock não prova nada
- **Testar só `localhost`** — verifier precisa de URL deployed, como usuário real
- **Auto-patch sem screenshot** — corre cego; sempre anexe screenshot + erro ao prompt de patch
- **Refactor amplo no patch** — corrigir só a falha específica; risco de regressions novas
- **Pass-threshold fraco** — TestSprite é binário; use `1.0`
- **Trust no `returncode` sem ler output** — registrar `test_output` + `error_details` para auditoria

## Fontes

- https://github.com/testsprite/testsprite-cli
- https://www.npmjs.com/package/@testsprite/testsprite-cli
- https://playwright.dev
- https://pptr.dev

Vídeo: `EIiXhCaZ4rw - I Mathematically CALCULATED the worth of Codex & Claude Code PLANS (AI Code King)`.
