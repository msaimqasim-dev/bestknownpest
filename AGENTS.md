# AGENTS.md

## Project shape
- Static single-page site: `index.html` is the only entrypoint. There is no `package.json`, build, test, lint, typecheck, or codegen step.
- CSS load order in `index.html` is significant: `css/variables.css` → `css/style.css` → `css/responsive.css` → `css/motion.css`. `js/main.js` is deferred.
- Page copy, phone/email/hours/links, blog dates, and review `cite` sources live in `index.html`; palette/type/spacing live in `css/variables.css`, section styles in `css/style.css`, responsive rules in `css/responsive.css`, and motion timings/keyframes in `css/motion.css`.

## Verification
- No automated checks exist. Preview via VS Code Live Server and manually check 1440, 1024, 768, and 390 px; submit both forms from the local preview.
- Keep the initial `hidden` attributes on `.menu-toggle`, `.hero-video-toggle`, `.review-controls`, and `.form-status`: JS reveals them conditionally, and `css/style.css` forces `[hidden] { display: none !important; }`.

## Runtime behavior
- Mobile nav switches at `max-width: 84rem`, matching `css/responsive.css`. FAQ is native `<details name="pest-faq">`; no JS is needed for it.
- `js/main.js` clones `.service-cards` at runtime into a hidden, `aria-hidden` duplicate for the marquee. Edit the original `<ul class="service-cards">` in `index.html`.
- Service links with `data-pest` prefill the contact form's `#pest` select; a manual change to that select clears the suggestion.
- Motion is gated by `prefers-reduced-motion` in both JS and CSS. Keep new animations/reveals behind the `no-preference` media query.

## Forms and deploy
- `service-request` and `newsletter` are Netlify Forms: keep `data-netlify="true"`, the hidden `form-name`, and the honeypot input in `index.html`. Netlify strips `data-netlify` after detection; the JS preview-status handler only runs while that attribute remains.
- Deploy the folder with `index.html` at the root, leave the build command blank, publish `.`, enable Netlify Forms detection, and redeploy before expecting submissions.
- The newsletter has no backend: its signups need an email provider or mailing-list workflow before being announced.
- Service-area copy must follow the client's published coverage list; blog URLs/dates follow the client's blog; review excerpts' source URLs are in `blockquote cite` attributes. Do not invent these details.

# Frontend project instructions for Codex

Work like a careful senior frontend engineer and UI designer, not a random redesign generator.

## Scope and priorities
1. Follow the user's specific request and the client's approved screenshots/content before general design advice.
2. Preserve existing design and working behavior unless a requested change requires otherwise. Do not silently redesign approved sections.
3. Use the repository's existing stack and conventions. For plain HTML/CSS/JS sites, do not add a framework or build tool without a clear need and approval.
4. Do not invent product details, client claims, reviews, metrics, testimonials, prices, URLs, or imagery. Flag missing information.
5. Prefer small, reversible edits; inspect related selectors/components before changing them.
6. Before editing UI, consult `.agents/skills/frontend-design-quality/SKILL.md` when the task involves website design, styling, UI responsiveness, or frontend usability.

## Visual quality baseline
- Establish or respect design tokens for type, color, spacing, radius, elevation, and content width.
- Match typography hierarchy, line-height, alignment, component spacing, visual rhythm, and image cropping to the existing reference.
- Prefer responsive grid/flex and fluid sizing over hard-coded absolute positioning.
- Meet accessibility basics: semantic elements, clear focus, labeled fields, adequate contrast, keyboard navigation, reduced-motion fallback.
- Keep interactions truthful: buttons must work, video icons must play video, forms must have an actual backend or openly disclose that submission is disabled.
- Optimize loading: correct image dimensions and format, avoid gratuitous JS, protect readability over motion.

## Workflow
1. Inspect existing implementation and any screenshot before proposing changes.
2. State what you will preserve and change in 2-5 lines.
3. Make requested edits only; prioritize the smallest effective set.
4. Validate desktop and mobile sizes and report what was actually tested.
5. Finish with a concise summary, relevant changed files, and unresolved dependencies.

Use `.agents/skills/frontend-design-quality/references/quality-checklist.md` for the final QA.
