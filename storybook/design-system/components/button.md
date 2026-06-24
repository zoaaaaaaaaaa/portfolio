# Button

> Provenance: **implementation-derived** from `2026 portfolio/styles.css` (`.btn`, `.nav__cta`). Needs review against a future Figma source.

## Purpose

Pill-shaped call-to-action used across the portfolio for primary and secondary actions (e.g. "View work", "Get in touch", "Let's talk"). Renders an `<a>` when `href` is set, otherwise a `<button>`.

## Anatomy

Container (pill) → label content. Optional leading/trailing inline content via `gap`.

## Variants & states

| Axis | Values |
|---|---|
| Variant | `primary` (solid inverse fill on dark canvas), `ghost` (transparent with hairline outline) |
| State | default, `:active` (1px nudge), `:disabled` (reduced opacity) |
| Element | `button` (default) or `a` when `href` is provided |

## Token contract

| Slot | Token |
|---|---|
| Radius | `--pf-comp-portfolio-button-radius` → `--pf-sys-shape-portfolio-pill` |
| Font / weight / size | `--pf-comp-portfolio-button-font`, `-weight`, `-font-size` |
| Primary bg / label | `--pf-comp-portfolio-button-primary-bg`, `-primary-label` |
| Ghost border / label | `--pf-comp-portfolio-button-ghost-border`, `-ghost-label` |
| Padding / gap | `--pf-sys-spacing-sm` / `--pf-sys-spacing-xl`, `--pf-sys-spacing-xs` |

No hardcoded visual values; all colors, radius, and type resolve through `comp → sys → ref`.
