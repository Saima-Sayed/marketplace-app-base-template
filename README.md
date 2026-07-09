# Marketplace App Base Template

Baseline Vite + React + TypeScript project for building Contentstack Marketplace apps, with team
conventions, linting, and testing already wired up and verified green. Clone this repo to start a
new app instead of scaffolding from scratch.

## Requirements

- Node `^20.19.0 || >=22.12.0`

## Getting started

```bash
npm install
npm run dev
```

Rename the project in `package.json` (`"name"`) before shipping.

## Project structure

The Vite build files (`package.json`, `index.html`, `vite.config.ts`, `tsconfig*.json`, `public/`)
live at the project root. All source code lives under `ui/src/`:

```
ui/src/
├── common/
│   ├── constants/
│   ├── hooks/
│   ├── locale/
│   ├── types/
│   └── utils/
├── components/     # shared Venus-first components (ErrorBoundary, Skeleton, modals, etc.)
├── containers/     # one folder per PRD UI location (App, DashboardWidget, etc.)
├── interceptor/    # axios interceptor (auth headers, error normalisation)
├── services/       # one folder per resource/domain (Asset, Entry, Release, etc.)
├── test/mocks/     # App SDK mock + style mock used by Jest
├── index.css
└── index.tsx
```

If the app needs a separate backend, add an `api/` folder at the same level as `ui/`.

See [`CLAUDE.md`](./CLAUDE.md) for the full set of team conventions (naming, SCSS composition,
error handling, etc.) enforced across this project.

## Scripts

| Script            | What it does                                    |
| ----------------- | ----------------------------------------------- |
| `npm run dev`     | Start the Vite dev server                       |
| `npm run build`   | Type-check (`tsc -b`) then build for production |
| `npm run lint`    | Run ESLint against `ui/src`                     |
| `npm test`        | Run the Jest test suite                         |
| `npm run preview` | Preview the production build locally            |

## Tooling

- **TypeScript** — strict mode + `noUncheckedIndexedAccess` enabled in `tsconfig.app.json`.
  `tsconfig.jest.json` extends it with a CommonJS/Node module setup so `ts-jest` and ESLint can
  type-check test files and root-level config files (`jest.setup.ts`, `vite.config.ts`).
- **ESLint** — pinned to v8 (`.eslintrc.json`) with `@typescript-eslint`. Notably: `no-explicit-any`
  and `no-floating-promises` are errors, and `fetch` is banned in favour of the axios instance in
  `ui/src/interceptor`.
- **Prettier** — default settings, no `.prettierrc`. `.prettierignore` excludes `node_modules`,
  `dist`, and build output.
- **Jest** — `ts-jest` + `jsdom`, configured in `jest.config.cjs`. Coverage is scoped to
  `containers/`, `common/utils/`, `common/hooks/`, and `services/` (the folders that carry logic —
  see `collectCoverageFrom`), with a 90% threshold across branches/functions/lines/statements.
  `ui/src/test/mocks/appSdk.mock.ts` mocks the Contentstack App SDK for tests; `styleMock.ts` stubs
  stylesheet imports.
- **Husky + lint-staged** — a pre-commit hook runs `lint-staged` (ESLint + Prettier on staged
  files), `tsc --noEmit`, and the full test suite with coverage. A commit fails if any of these
  fail — don't bypass with `--no-verify`.

## Baseline verification

This template was verified green end-to-end before being committed: `npm run lint`, `npm test --
--coverage --passWithNoTests`, `npx tsc --noEmit`, and `npm run build` all pass on a clean clone.
