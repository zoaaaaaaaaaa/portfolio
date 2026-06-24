# Metric

> Provenance: **implementation-derived** from `2026 portfolio/styles.css` (`.metric`). Needs review against a future Figma source.

## Purpose

Compact stat card used in case-study headers to surface a single outcome at a glance — a headline value over a supporting label (e.g. "~80%" / "Write-up time cut"). Typically rendered four across in a row.

## Anatomy

Container → value (display serif) → label (small body, muted).

## Variants & states

Display-only; no interactive states. The value accepts numeric ("~80%", "8 sources") or short textual ("Every team", "Live") content; layout is unchanged.

## Token contract

| Slot | Token |
|---|---|
| Surface / border / radius | `--pf-comp-portfolio-metric-bg`, `-border`, `-radius` |
| Value | `--pf-comp-portfolio-metric-num-font`, `-num-color`, `-num-size` |
| Label | `--pf-comp-portfolio-metric-label-color`, `-label-size` |
| Padding / gap | `--pf-sys-spacing-l`, `--pf-sys-spacing-xs` |
