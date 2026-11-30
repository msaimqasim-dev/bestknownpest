---
name: frontend-design-quality
description: Review, build, or polish visually consistent, responsive, accessible websites and UI components using the existing project design system. Use for HTML/CSS/JS, Figma-to-code, visual QA, spacing, typography, component refinement, responsive bugs, or landing-page design. Preserve approved sections unless asked to redesign them.
---

# Frontend Design Quality

Use this workflow for web UI tasks. It is an original frontend adaptation informed by general principles in Owl-Listener/ai-design-skills (not a verbatim copy of that AI-product-focused repository).

## 1. Understand the real task
- Determine whether the user wants a *visual redesign*, *fidelity to a reference*, *CSS sizing/padding fixes*, *new content*, or *functional fixes*. These are distinct tasks.
- Read screenshots, design files, stylesheets, and related scripts before editing.
- Explicit user requirements and approved client designs override these default recommendations.
- For ambiguous aesthetic choices, prefer conservative improvements to existing direction rather than wholesale redesign.

## 2. Make a visual inventory
- Record brand colors, typography, spacing, max-width, columns, imagery, button variants, card variants, breakpoints, hover/focus states.
- Identify inconsistent values or components; reuse existing design tokens first.
- Check visual hierarchy from H1 through card labels, not just individual font sizes.
- Read `references/design-system.md` as a checklist, not as fixed pixel mandates.

## 3. Implement with discipline
- Build the simplest maintainable solution using the project stack; do not introduce frameworks unrequested.
- Prefer semantic HTML, CSS grid/flexbox, fluid containers, clamp() where it improves typography, and explicit media queries for real content breakpoints.
- Make each component comfortable for touch, keyboard, and reduced-motion users.
- Preserve legitimate content; do not invent reviews, metrics, certifications, service area, or URLs.
- If assets are missing, use clearly identified placeholders only with user approval or existing project conventions.

## 4. Evaluate rather than guess
- Compare before and after at the same viewport, including 1440, 1024, 768, 390 and 320 px when tools permit.
- Check content overflow, spacing rhythm, tap target size, focus state, contrast, image crops, line breaks, and form interaction.
- Use an issue rubric: severity, affected viewport/section, observed evidence, smallest fix, validation result.
- Use `references/quality-checklist.md` before reporting completion.

## 5. Finish clearly
- Report only what actually changed and verified; distinguish visual inspection from code-only inspection.
- Note any forms without submission backend, external links, missing source images, unverifiable claims, and untested viewports.
- Do not describe an untested site as pixel-perfect or production-ready.

## Source ideas used (adapted, not copied)
- `progressive-disclosure`: avoid overwhelming first-time users.
- `generative-ui`: set component, spacing, style, and accessibility boundaries.
- `constraint-specification`: state what must not change.
- `feedback-loops`: keep accepted parts and modify rejected parts.
- `output-quality-rubrics` and `comparative-evaluation`: evaluate on objective criteria and before/after comparisons.
- `transparency-patterns` and `trust-calibration`: do not imply unverified claims or functionality.
- `prompt-versioning`: use Git commits/tags for reversible changes.

Original upstream: https://github.com/Owl-Listener/ai-design-skills (MIT license). Its main focus is AI product interaction, not traditional visual web design.
