# Field Ops — Progress Log

Running log of work done on this repo, session by session. Newest entries on top.

---

## 2026-07-16 — Environment setup, README audit, capstone spec check

### 1. Dependency install

- Repo had no `node_modules` anywhere in the workspace.
- Ran `pnpm install` from the root — resolved and installed **836 packages** across all 4 workspace projects (root, `apps/web`, `apps/mobile`, `packages/core`).

### 2. Audited README claims against actual repo state

The README's tech-stack line claims _"Monorepo template with workspaces, lint, format, type-check, and CI pre-configured."_ Verified each item:

| Item       | Status  | Notes                                                                                                                                                                         |
| ---------- | ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Workspaces | Done    | `pnpm-workspace.yaml` covers `apps/*` and `packages/*`; 4 projects                                                                                                            |
| Lint       | Done    | ESLint flat config in every package; root `pnpm lint` runs `pnpm -r run lint`                                                                                                 |
| Format     | Done    | `.prettierrc` / `.prettierignore` added; root `format` / `format:check` scripts added; `pnpm format:check` passes clean repo-wide                                             |
| Type-check | Done    | `apps/web`, `apps/mobile`, and `packages/core` each have a `typecheck` script (`tsc --noEmit`); root `typecheck` script (`pnpm -r run typecheck`) runs all of them and passes |
| CI         | Missing | No `.github/workflows/` directory — nothing runs automatically on push/PR                                                                                                     |

### 3. Compared installed dependencies against the capstone spec

Checked `apps/web/package.json`, `apps/mobile/package.json`, and `packages/core/package.json` against the "React & React Native Capstone — Multi-Platform App Accelerator" spec (page 3 of `Capstone_Projects_Accelerators.pdf`).

**Already installed:** TypeScript, React + Vite, React Native (Expo), TanStack Query, React Navigation, Zod, Playwright (web only), pnpm workspaces.

**Missing (not yet installed anywhere in the repo):**

- **Storybook** — needed for the shared cross-platform component primitives / design system called out in the spec.
- **Detox** — needed for mobile E2E testing (spec pairs Playwright for web with Detox for mobile).

### 4. Git state review

- Branch `master`, in sync with `origin/master`.
- History: 2 commits (`Initial commit: monorepo with mobile (Expo), web (Vite), and core package`, `Add project README with full setup guide`).
- Working tree has 22 modified files and 3 untracked paths (`.prettierignore`, `.prettierrc`, `packages/core/src/index.ts`) — none committed or pushed yet.

### 5. Format and type-check completed

- Confirmed `.prettierrc`, `.prettierignore`, and root `format` / `format:check` / `typecheck` scripts were already present among the uncommitted changes.
- `pnpm format:check` initially flagged 6 unformatted files; ran `pnpm format` to fix them.
- Re-ran both `pnpm format:check` and `pnpm typecheck` — both pass clean across the whole workspace.

### Open items / next steps

- [ ] Add Storybook (web, and mobile if a cross-platform setup is wanted)
- [ ] Add Detox to `apps/mobile`
- [ ] Add a GitHub Actions workflow for lint/format/typecheck on push and PR
- [ ] Commit and push the current pending changes to `origin/master`
