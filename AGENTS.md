# Repository Guidelines

## Project Structure & Module Organization

CodeConnect is a pnpm workspace with two TypeScript applications under `apps/`.

### Frontend

Organize React components under `apps/frontend/src/` using Atomic Design. Group them by responsibility in `atoms/`, `molecules/`, `organisms/`, `templates/`, and `pages/`. Keep assets beside their components. Use Tailwind CSS for styling. Tailwind setup is pending.

### Backend

Apply SOLID principles in `apps/backend/src/`. Keep NestJS controllers focused on HTTP, delegate business logic to services, and inject dependencies. Follow REST conventions with resource URLs, appropriate HTTP methods, and meaningful status codes. The global `/api` prefix in `main.ts` applies to every controller.

## Build, Test, and Development Commands

Run these commands from the repository root using pnpm 12.31.0.

- `pnpm install` installs dependencies for both apps.
- `pnpm dev` starts Vite and NestJS in parallel. Use `pnpm dev:frontend` or `pnpm dev:backend` to run one app.
- `pnpm typecheck` checks both apps without emitting files.
- `pnpm build` builds both apps. Use `pnpm build:frontend` or `pnpm build:backend` for a single app.

The backend reads `PORT` and defaults to 3000. If you change it locally, update the `/api` proxy target in `apps/frontend/vite.config.ts` to match.

## Coding Style & Naming Conventions

Apply these rules to both apps.

- Write all code in English. Use strict TypeScript, two spaces, single quotes, and semicolons.
- Use UpperCamelCase for files, classes, components, functions, and methods (e.g. `UserCard.tsx`, `UserService`, `FindUser`).
- Use `SNAKE_CASE` for enums, enum members, constants, and static data (e.g. `USER_STATUS`, `MAX_RETRIES`).
- Limit each function or method body to one indentation level. Use guard clauses and extract helpers to avoid nesting.
- Avoid dead code and unnecessary loops. Prefer concise language features such as optional chaining and nullish coalescing.

## Testing Guidelines

Every frontend component must have at least one test covering its essential behavior. For example, verify that activating a submit button calls its handler. Each frontend and backend test must contain exactly one assertion.

No test runner is configured yet. Run `pnpm typecheck` and `pnpm build` before submitting changes. Smoke-test `GET /api/health` through Vite and expect `{"status":"ok"}`.

## Commit & Pull Request Guidelines

Never create a commit without explicit user authorization. Always suggest a message using Conventional Commits, such as `feat(frontend): add profile card`. A suggestion grants no authorization.

Describe the change in each pull request, link related issues, list checks performed, and include screenshots for visible UI changes.
