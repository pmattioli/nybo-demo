# CORE.md — an-app-for
# Always loaded by every nybo skill. Keep under 50 lines.

## Project
An app for tracking tasks

Stack note: React + Vite frontend (src/, built into public/) served by an Express API (server.js). In-memory store, no DB. Plain JavaScript (JSX) — not TypeScript despite the convention text below.

## Working Directory
.

## Key Commands
- Dev: npm run dev
- Build: npm run build
- Test: npm run test
- Lint: npm run lint

## Stack
- Runtime: node
- Framework: express (API) + React 18 (UI)
- Language: JavaScript / JSX
- Frontend: React + Vite (src/ → built into public/)
- Backend: Express (server.js), in-memory task store

## Universal Conventions
- Follow project conventions
- Use strict TypeScript
- Keep generated files under 500 lines
- Use Mermaid for flow/sequence diagrams in specs

## Active Domains
- api — Backend route handlers, validation helpers, response shapes
- frontend — React component rendering, hooks, accessibility

