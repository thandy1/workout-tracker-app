# AGENTS.md

## Project

Workout tracker monorepo (npm workspaces): `apps/api` (Express, TypeScript, Drizzle)
and `apps/web` (React, TypeScript, Vite). PostgreSQL.

## Rules

- Work in small chunks. Explain the plan before editing.
- Make targeted changes. Ask before adding dependencies.
- API layers: router → controller → service → repository. Business logic lives in services.
- Check the current docs or skills first before working.
- Include tests with behavior changes.
- Before finishing, run `npm run lint` and `npm run format:check`.
- Never hand-edit generated files.
- Never commit secrets or `.env` files.
- Database names: plural snake_case tables and snake_case columns.

## Git

- Branches: `type/short-name`
- Commits: Conventional Commits. Add a scope only when a change is specific to one app or area.
