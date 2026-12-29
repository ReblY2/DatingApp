# AGENTS.md

## Tech Stack (Actual Repo Baseline)
- **Framework:** Next.js `^16.2.10` (App Router, `src/app/`)
- **React:** `^19.2.7`
- **Language:** TypeScript `^5` (strict mode)
- **UI & Pickers:** MUI `^6.0.0` (`@mui/material`, `@mui/icons-material`, `@mui/material-nextjs`), `@mui/x-date-pickers` `^7.0.0`
- **Styling:** Sass (`sass` `^1.77.8`, `.module.scss`), `classnames`, Emotion (`@emotion/cache`, `@emotion/react`, `@emotion/styled`)
- **State & Data:** Redux Toolkit `^2.12.0`, `react-redux` `^9.3.0`, `axios` `^1.7.9`, `dayjs`
- **Forms & Auth/Cookies:** `react-hook-form` `^7.54.2`, `jose`, `js-cookie`, `next-themes` (`next-auth` is in `dependencies`—do not introduce it into auth flows unless explicitly asked)
- **Architecture:** FSD with `app` = Next.js App Router (`src/app/`) and `root` = FSD `app` layer (`src/root/`)
- **Quality & Arch Gates:** ESLint 9 flat config (`eslint-plugin-boundaries`, `eslint-plugin-import`, `eslint-plugin-prettier`), Prettier, Jest + Testing Library + MSW, `madge`, `dependency-cruiser` (`dependency-cruiser.config.mjs`)

## Repository Commands & Required Checks
Run these via `package.json` scripts (prefer repo scripts over ad-hoc commands):
- **Type check:** `npm run type-check` (`tsc --noEmit`)
- **Lint:** `npm run lint` (auto-fix only when requested: `npm run lint:fix`)
- **Format check:** `npm run format:check` (`prettier --check .`)
- **Unit/integration tests:** `npm test` (or `npm run test:watch` locally)
- **Architecture & cycles:** `npm run arch:check` (`npm run cycle:madge` + `npm run arch:fsd`)
- **Production build:** `npm run build`

## Architecture & Public API Enforcement
Layer hierarchy (strictly downward):
`app` → `root` → `processes` → `widgets` → `features` → `entities` → `shared`

- **Public API entrypoints:** Every slice in `entities/*`, `features/*`, `widgets/*`, `processes/*`, and `root/*` must import/export only through `index`, `client`, or `server` entrypoints. Deep imports (`@/<layer>/*/*` outside those entrypoints) fail `no-restricted-imports`.
- **Circular dependencies:** Zero cycles are allowed (`import/no-cycle`, `madge`, and `dependency-cruiser` `no-circular`).
- **Prettier formatting:** Formatting mismatches are ESLint errors (`prettier/prettier: "error"`). Do not fight Prettier rules with manual overrides.
- **Console usage:** `no-console` is a warning—remove debug logs before finishing.
- **Ignored paths:** Respect `.next/`, `node_modules/`, `**/*.scss`, `**/*.css`, `scripts/`, and `coverage/` exclusions.

## Strict Agent Guardrails (Do / Don't)
- **DO** inspect existing slices in `shared/`, `entities/`, `features/`, `widgets/`, `processes/`, and `root/` before adding files—reuse existing utilities, hooks, and components.
- **DO** keep diffs minimal and strictly scoped to the task.
- **DO NOT** modify `dependency-cruiser.config.mjs`, `eslint.config.*`, or `package.json` scripts/overrides unless explicitly asked.
- **DO NOT** install or remove packages in `package.json` without approval.
- **DO NOT** add `next-auth` wrappers or alter cookie/token storage conventions unless explicitly requested.
- **DO NOT** leave dead code, commented-out blocks, unused imports, or `@ts-ignore` / `@ts-nocheck` / `eslint-disable` suppressions.

## Naming & File Conventions
- **Slices & folders:** `kebab-case` (e.g., `features/auth-by-email/`, `entities/user-profile/`).
- **Components & styles:** `PascalCase.tsx` co-located with `PascalCase.module.scss` when custom styles are needed.
- **Hooks:** `useCamelCase.ts`.
- **Redux files:** `*.slice.ts`, `*.selectors.ts`.
- **Exports:** Named exports everywhere except Next.js App Router special files (`page.tsx`, `layout.tsx`, `loading.tsx`, `error.tsx`, `not-found.tsx`, `route.ts`).

## MUI, React 19 & SCSS Coexistence Rules
- **SSR cache & theme:** Wire `@mui/material-nextjs` cache provider and MUI `ThemeProvider` inside `src/root/` and mount in `src/app/layout.tsx`.
- **Styling boundaries:** Use `classnames` with `.module.scss` for multi-property layouts, animations, and custom states; reserve `sx` for small theme-aware adjustments and avoid `!important` or inline `style={{}}` for layout.
- **Forms & dates:** Standardize forms on `react-hook-form` and date handling on `dayjs` with `@mui/x-date-pickers`.
- **Hydration & security:** Never expose secrets via `NEXT_PUBLIC_`, never read browser globals during SSR render without guards, and keep `httpOnly` cookie handling server-safe.

## Redux & Testing Rules
- **Serializable state:** Keep Redux Toolkit state strictly serializable; derive computed data with selectors.
- **Tests & mocks:** Add or update Jest / Testing Library tests for changed slices, selectors, hooks, and critical flows, using `msw` for network mocking.
- **Pre-completion gate:** Run `npm run type-check`, `npm run lint`, `npm run format:check`, `npm run arch:check`, and `npm test` (plus `npm run build` for routing, SSR, or config changes), then report changed files and verification results.