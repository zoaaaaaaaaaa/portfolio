# Work Card

> Provenance: **implementation-derived** from `2026 portfolio/styles.css` (`.work-card`). Needs review against a future Figma source.

## Purpose

Project card used in the portfolio works grid (2×2 on desktop). Surfaces a case study as a media panel with a large serif ordinal, an eyebrow tag, a serif title, a one- or two-line summary, and a call to action. The whole card is a link.

## Anatomy

Link container → media panel (with ordinal `01`–`04`) → body (eyebrow tag → serif title → description → "Read case study →" CTA).

## Variants & states

Display-only. `:hover` lifts the card (`translateY(-4px)`). Content is fully driven by props (`index`, `tag`, `title`, `description`, `href`, `ctaLabel`); there are no visual variants beyond content length.

## Token contract

| Slot | Token |
|---|---|
| Card radius / border | `--pf-comp-portfolio-work-card-radius`, `-border` |
| Media background | `--pf-comp-portfolio-work-card-media-bg` |
| Ordinal | `--pf-comp-portfolio-work-card-num-font`, `-num-color` |
| Title | `--pf-comp-portfolio-work-card-title-font`, `-title-color`, `-title-size` |
| Tag | `--pf-comp-portfolio-work-card-tag-color`, `-tag-size` |
| Description | `--pf-comp-portfolio-work-card-desc-color`, `-desc-size` |
| CTA | `--pf-comp-portfolio-work-card-more-color` |
