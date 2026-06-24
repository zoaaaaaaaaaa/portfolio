# Storybook Implementation Map — 2026 Portfolio Design System

> Provenance note: there is **no upstream `design-system-extractor` package**. Tokens and
> components here are **implementation-derived** from `../styles.css` (the hand-built static
> portfolio site one level up). All component docs are marked `implementation-derived` /
> `needs-review` until reconciled against a future Figma source.

## Environment

| Item | Value |
|---|---|
| Workspace root | `2026 portfolio/storybook` (subfolder of the static site) |
| Bootstrap | bundled `storybook-template` via `install_storybook_template.mjs` (name "2026 Portfolio Design System", prefix `pf`) |
| Framework | React 19 + Vite 8 + Storybook 10 |
| Node | **22.23.1 via nvm** (`nvm use 22`) — Vite 8 needs ≥20.19/22.12; check scripts import `.ts` directly (needs Node type-stripping) |
| `rg` dependency | catalog check shells out to ripgrep → symlinked VS Code's `rg` into `~/.local/bin/rg` |
| Token prefix | `pf` (3-tier: `ref → sys → comp`) |
| Figma export addon | vendored + wired by template (`@harrychuang/storybook-addon-figma-export`) |

## Token layers added (Portfolio section appended to each file)

| Layer | File | Decision |
|---|---|---|
| ref | `tokens/tokens-ref.css` | created — noir/paper/stone/cream/ink raw colors, `white-alpha-10`, `instrument-serif`, `radius-18` |
| sys | `tokens/tokens-sys.css` | created — `--pf-sys-color-portfolio-*`, `--pf-sys-typeface-portfolio-display/body`, portfolio shape/size/weight roles → ref |
| comp | `tokens/tokens-comp.css` | created — `--pf-comp-portfolio-button-*`, `-work-card-*`, `-metric-*` → sys |

## Components

| Component | id | Story title | Files | Decision | Status |
|---|---|---|---|---|---|
| Button | `button` | Components/Actions/Button | `src/components/button/{Button.tsx,Button.css,Button.stories.tsx}` | create | done |
| Work Card | `work-card` | Components/Data Display/Work Card | `src/components/work-card/*` | create | done |
| Metric | `metric` | Components/Data Display/Metric | `src/components/metric/*` | create | done |
| Example Card | `example-card` | Components/Examples/Example Card | template starter | keep (catalog sanity) | done |

Docs: `design-system/components/{button,work-card,metric}.md` (implementation-derived; `button.md`
overwrote an orphan stock-app doc not wired to any active story).

## Config changes

- `src/storybook/componentCatalog.ts` — added `Actions` + `Data Display` categories and 3 seeds.
- `.storybook/project.config.ts` — `catalog.componentStoriesRoot` `src/components/example-card` → `src/components`; widened `stories` glob to `../src/components/*/*.stories.*`.
- `.storybook/preview-head.html` — added Inter + Instrument Serif Google Fonts links.

## Verification (Node 22)

- `npm run check` — tokens ✅, catalog (4 stories) ✅, figma-plugin ✅, typecheck ✅
- `npm run storybook:build` — ✅ (after clean reinstall under Node 22 for `oxc-parser` arm64 binding)
- Live render screenshots confirmed for Button, Work Card, Metric (dark theme + Instrument Serif).

## Open / next

- Stories carry no `figmaSourceUrl` (no Figma source exists). Add when a Figma file is created.
- Remaining portfolio surfaces not yet componentized: `Nav`, `ContactBlock` (cream), `HeroVisual`, case-study `DetailList`.
- The template still ships stock-app starter content (`design-system/components/*.md`, prototypes) — leave until replaced so catalog/foundation checks stay meaningful, or prune in a later pass.
- Reconcile implementation-derived docs against Figma when available (then flip provenance to `extracted`).
