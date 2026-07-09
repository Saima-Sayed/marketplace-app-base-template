# CLAUDE.md — Project Conventions (Contentstack Marketplace App)

This file is the single source of truth for how this app is built. The developer, test, and
reviewer skills all enforce it. Keep it accurate; update it when a convention changes.

## Stack

- Vite + React + TypeScript (strict mode).
- axios for ALL HTTP calls — never `fetch`.
- Venus Components (`@contentstack/venus-components@latest`) first. Build a custom component ONLY
  when Venus has no equivalent, and then follow Venus v2 design tokens and color scheme.
- State management is decided during implementation planning (not in the PRD). Options:
  Context API · TanStack Query · Redux Toolkit · Zustand. Document the choice and rationale.

## Hard rules (enforced by ESLint + TypeScript strict mode)

- No `any` — use precise types or `unknown` + narrowing. Enforced via `@typescript-eslint/no-explicit-any`.
- No floating promises — every async call is awaited or explicitly handled. Enforced via `@typescript-eslint/no-floating-promises`.
- No `fetch` — use axios exclusively. Enforced via `no-restricted-globals`.
- Null-safety on all SDK and API responses — treat every Contentstack App SDK response as possibly
  null/undefined and guard before use. Enforced by TypeScript `strict` + `noUncheckedIndexedAccess`.
- Typed error handling — services throw typed errors; UI catches via error boundaries + user-visible
  states. No silent failures. Enforced during code review (sub-step 2.5).

## Every location must have

- A loading state.
- An error boundary + a user-visible error state (no silent failures).
- Null-safety on all SDK and API data.
- Types in `src/common/types/` — no inline `any`.

## File naming

- Components: `PascalCase.tsx` (e.g., `AssetPanel.tsx`).
- Hooks: `useThing.ts`.
- Services: `thing.service.ts` (under `src/services/<Resource>/`).
- Types: `thing.types.ts`.
- Tests: mirror source as `<name>.test.tsx` / `.test.ts`.

## Folder structure (UI-only app)

Vite project files (`package.json`, `index.html`, `vite.config.ts`, `tsconfig*`, `public/`) live
at the project root; the source tree lives under `ui/src/`:

```
ui/
└── src/
    ├── common/
    │   ├── constants/
    │   ├── hooks/
    │   ├── locale/
    │   ├── types/
    │   └── utils/
    ├── components/      # shared Venus-first components
    ├── containers/      # one folder per PRD UI location
    ├── interceptor/
    │   └── index.ts     # axios interceptor (auth headers, error normalisation)
    ├── services/        # one folder per resource/domain
    │   └── index.ts
    ├── index.css
    └── index.tsx
```

If a backend is required, mirror under `api/` at the same level as `ui/`.

## Testing

- Jest + React Testing Library.
- ≥ 90% coverage (branches, functions, lines, statements), scoped to `src/containers/`,
  `src/common/utils/`, `src/common/hooks/`, and `src/services/` — not a blanket global threshold.
  Shared, non-location UI (`src/components/`) and pure data folders (`src/common/constants/`,
  `src/common/locale/`, `src/common/types/`) are out of test scope.
- Every test references the PRD AC it covers (e.g., `describe('AssetPanel [AC-3.2]', ...)`).
- Mock the App SDK and axios — never make real network calls in tests.

## Pre-commit (Husky)

ESLint · Prettier (default settings) · `tsc --noEmit` · `jest --coverage`. All must pass.
