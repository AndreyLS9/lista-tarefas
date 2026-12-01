# Lista de Tarefas

![CI/CD](https://github.com/AndreyLS9/lista-tarefas/actions/workflows/ci-cd.yml/badge.svg)

Aplicação web de lista de tarefas com pipeline de CI/CD completa.

**Site:** https://lista-tarefas-4ny.pages.dev/

## Tecnologias
Vite, JavaScript, Vitest, ESLint, GitHub, GitHub Actions e Cloudflare Pages.

## Pipeline
1. **Lint:** ESLint verifica o código.
2. **Testes:** Vitest roda os testes unitários.
3. **Build:** Vite gera a pasta `dist/`, guardada como artefato.
4. **Deploy:** publica `dist/` no Cloudflare Pages (só na branch `main`).

O deploy só acontece se lint, testes e build passarem.