# Design System Audit Reference

These are **suggested starting points**, never unconditional requirements. Match the supplied Figma, brand guide, and existing approved design first.

## Foundation
- Define palette roles: primary, surface, ink, muted text, borders, focus, success/warning/error. Evaluate contrast.
- Typography: H1 > H2 > H3 > body > supporting copy; predictable type scale; avoid too many weights, line-height 1.45-1.7 for paragraphs.
- Spacing: choose a consistent scale (e.g. 4, 8, 12, 16, 24, 32, 48, 64, 80); use tokens rather than untracked one-offs.
- Container width: typically 1120-1440px depending on the composition; small screens need safe horizontal gutters.
- Components: consistent button dimensions, card radii, border/shadow behavior, aligned actions, form control sizing, hover/focus states.
- Imagery: purpose-driven crops, proper aspect ratios, avoid stretching, optimized formats, meaningful alt text where images convey content.

## Typography starting ranges
- Large marketing H1: ~56-80px on spacious desktop, ~32-44px on phones (adjust for content length).
- H2: ~32-44px desktop, ~26-34px mobile.
- Cards: ~18-22px headings, 15-17px description.
- Body: ~16-18px; secondary copy typically >=14px.
- Mobile: avoid text beneath accessible legibility and never scale headings purely with vw without clamping.

## Spacing starting ranges
- Section vertical spacing: ~64-96px desktop, ~40-64px mobile, adjusted for design intent.
- Desktop horizontal gutters: ~24-48px; mobile ~16-24px.
- Card padding: often ~20-32px; gap ~16-24px.
- Form fields: comfortable height usually >=44px and sufficiently separated labels.

## Responsive checks
- 1440px: composition, content width, hierarchy.
- 1024px: nav collision, two-column pressure, text wraps, cards.
- 768px: tablet stacking and overlong titles.
- 390px/320px: no horizontal scroll, unclipped content, touch targets.
- Breakpoints should follow actual content pressure, not a fixed device list alone.

## Interaction pattern rules
- Button labels and destinations must agree.
- Anchor targets must exist and account for sticky headers.
- Use a real <button> for stateful interactions; clickable anchors for navigation.
- Hover-only states must have keyboard focus equivalents.
- Autoplay videos: muted/playsinline, poster fallback, user pause control, reduced-motion strategy.
- Never display a success message for a form that did not submit.
