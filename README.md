# Field Ops

A pnpm monorepo containing a mobile app (Expo/React Native), a web app (Vite/React), and a shared core package.

Repository: https://github.com/testloto/Capstone_Field-ops

## Tech stack

- **Package manager:** pnpm workspaces (monorepo)
- **Mobile:** Expo (React Native), TypeScript, `expo-router`
- **Web:** Vite, React, TypeScript
- **Shared code:** `packages/core` — common types/utils/validators (`axios`, `zod`)
- **Linting:** ESLint (flat config) in every package
- **Formatting:** Prettier, run from the workspace root
- **Type-checking:** `tsc --noEmit` in every package, run from the workspace root
- **Data fetching:** TanStack Query + Axios (mobile and web)
- **Validation:** Zod

## Project structure

```
field-ops/
├── package.json               # workspace root
├── pnpm-workspace.yaml        # packages: apps/*, packages/*
├── .gitignore                 # workspace-wide ignore rules
│
├── apps/
│   ├── mobile/                # Expo app
│   │   ├── app.json
│   │   ├── eslint.config.js
│   │   └── src/
│   │       ├── app/           # expo-router pages
│   │       ├── components/
│   │       ├── constants/
│   │       └── hooks/
│   │
│   └── web/                   # Vite + React app
│       ├── vite.config.ts
│       ├── eslint.config.js
│       └── src/
│
└── packages/
    └── core/                  # shared package
        ├── eslint.config.js
        └── src/
            ├── api/
            ├── auth/
            ├── types/
            ├── utils/
            └── validators/
```

## Prerequisites

- **Node.js** v20+ (developed/tested on v24.11.0)
- **pnpm** — this repo pins the package manager via `devEngines` in the root `package.json`:
  ```json
  "devEngines": {
    "packageManager": { "name": "pnpm", "version": "^11.13.1", "onFail": "download" }
  }
  ```
  Install/activate the matching pnpm version via corepack (bundled with Node):
  ```
  corepack enable
  corepack prepare pnpm@11.13.1 --activate
  ```
- **Git**

> ⚠️ **Always use `pnpm`, never `npm`/`npx`, inside this repo.** Because of the `devEngines` pin above, running `npm install` or `npx <tool>` anywhere under `field-ops/` fails with `EBADDEVENGINES`. Use `pnpm install` and `pnpm dlx <tool>` instead.

## Getting started

```
git clone https://github.com/testloto/Capstone_Field-ops.git field-ops
cd field-ops
pnpm install
```

If pnpm reports `ERR_PNPM_IGNORED_BUILDS` (a dependency's install script was skipped), review and approve it:

```
pnpm approve-builds
```

## Running the apps

### Mobile (Expo)

```
cd apps/mobile
pnpm start        # Expo dev server — scan the QR code with Expo Go
pnpm android       # run on an Android emulator/device
pnpm ios           # run on an iOS simulator (macOS only)
pnpm web           # run the Expo app in a browser
```

### Web (Vite)

```
cd apps/web
pnpm dev           # start the dev server
pnpm build         # type-check (tsc -b) and produce a production build
pnpm preview       # preview the production build locally
```

## Linting

Run lint across every package in the workspace from the repo root:

```
pnpm lint
```

Or target a single package:

```
pnpm --filter mobile lint
pnpm --filter web lint
pnpm --filter core lint
```

## Formatting

Prettier is configured at the workspace root (`.prettierrc`, `.prettierignore`) and covers every package — there's no per-package Prettier setup.

Check formatting without writing changes:

```
pnpm format:check
```

Auto-fix formatting across the whole repo:

```
pnpm format
```

## Type-checking

Run `tsc --noEmit` across every package in the workspace from the repo root:

```
pnpm typecheck
```

Or target a single package:

```
pnpm --filter mobile typecheck
pnpm --filter web typecheck
pnpm --filter core typecheck
```

## Building this monorepo from scratch

These are the steps to reproduce this workspace in an empty folder.

### 1. Initialize the workspace root

```
mkdir field-ops && cd field-ops
pnpm init
```

Create `pnpm-workspace.yaml`:

```yaml
packages:
  - apps/*
  - packages/*
```

Pin the package manager in `package.json` so `npm`/`npx` can't be used by mistake:

```json
"devEngines": {
  "packageManager": { "name": "pnpm", "version": "^11.13.1", "onFail": "download" }
}
```

### 2. Scaffold the web app

```
mkdir apps
pnpm create vite@latest apps/web -- --template react-ts
cd apps/web
pnpm add @tanstack/react-query axios react-router-dom zod
pnpm add -D eslint-plugin-react-hooks eslint-plugin-react-refresh
```

### 3. Scaffold the mobile app

```
cd apps
pnpm dlx create-expo-app mobile
```

Expo's template ships a few extras worth removing for a clean, non-AI-tool-branded repo:

```
cd mobile
rm -rf .git .claude CLAUDE.md AGENTS.md
```

(`create-expo-app` initializes its **own** git repo inside the new folder — always delete it in a monorepo, otherwise the parent repo treats the app as a submodule/gitlink instead of tracking its files directly.)

Add shared runtime deps to match the web app:

```
pnpm add @tanstack/react-query axios zod
```

### 4. Create the shared core package

```
mkdir -p packages/core/src/{api,auth,types,utils,validators}
cd packages/core
pnpm init
pnpm add axios zod
```

### 5. Install everything

From the workspace root:

```
pnpm install
```

### 6. Set up linting for every package

Root:

```
pnpm add -Dw eslint @eslint/js typescript typescript-eslint globals prettier
```

> ⚠️ **Pin `typescript` explicitly** — do not let it resolve to the newest major version. `typescript-eslint@8.x` is built against the classic TypeScript compiler API and crashes (`Cannot read properties of undefined (reading 'Cjs')`) against TypeScript 7's native compiler. Pin it to match the apps:
>
> ```
> pnpm add -Dw typescript@~6.0.3
> ```

Mobile — Expo's CLI configures ESLint automatically on first run:

```
pnpm --filter mobile lint
```

Core — add ESLint manually (no framework CLI to do it for you):

```
pnpm --filter core add -D eslint @eslint/js typescript-eslint globals
```

then add `packages/core/eslint.config.js`:

```js
import js from '@eslint/js';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  { ignores: ['dist'] },
  {
    files: ['**/*.ts'],
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    languageOptions: {
      ecmaVersion: 2022,
      globals: globals.node,
    },
  },
);
```

Add a `lint` script to `packages/core/package.json` and to the workspace root:

```json
// packages/core/package.json
"scripts": { "lint": "eslint ." }

// root package.json
"scripts": { "lint": "pnpm -r run lint" }
```

### 7. Add a root `.gitignore`

Cover dependencies, build output, and platform/editor noise workspace-wide:

```gitignore
node_modules/
dist/
dist-ssr/
web-build/
.expo/
expo-env.d.ts
.kotlin/
/ios
/android
.metro-health-check*
logs
*.log
.env
.env.local
.env*.local
*.tsbuildinfo
.vscode/*
!.vscode/extensions.json
.idea
.DS_Store
```

### 8. Initialize git and push to GitHub

```
git init
git add -A
git commit -m "Initial commit"
```

Create an **empty** repo on GitHub (no README/.gitignore/license), then:

```
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin master
```

## Known gaps (not yet configured)

- **CI:** no `.github/workflows/` — lint/format/type-check don't run automatically on push or PR yet.
- **Storybook:** not set up — no shared component-library/design-system tooling yet.
- **E2E testing:** Playwright is installed for `web`, but there's no Detox setup for `mobile` yet.

## Troubleshooting

**`EBADDEVENGINES` when running `npm install` or `npx ...`**
This repo requires pnpm (see `devEngines` in the root `package.json`). Use `pnpm install` / `pnpm dlx <tool>` instead.

**`ERR_PNPM_ADDING_TO_ROOT`**
You ran `pnpm add <pkg>` from the workspace root without specifying a target package. Use `pnpm --filter <package> add <pkg>` to add a dependency to a specific app/package, or `pnpm add -w <pkg>` if you deliberately want it at the workspace root.

**`ERR_PNPM_IGNORED_BUILDS`**
A dependency's install/build script was skipped for supply-chain safety. Review and approve it with:

```
pnpm approve-builds
```

**ESLint crashes with `Cannot read properties of undefined (reading 'Cjs')`**
A `typescript` version mismatch — something in the workspace resolved to TypeScript 7 (the new native compiler), which `typescript-eslint@8.x` doesn't support yet. Make sure `typescript` is pinned to `~6.0.x` in every `package.json` that declares it.
