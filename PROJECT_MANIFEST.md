# PROJECT_MANIFEST.md

Source of truth for project facts. Other skills must read this file before
code or test changes.

On conflict: this file wins on project facts; `CLAUDE.md` wins on process.

## 1. Project Overview

- **Purpose:** Company homepage for Kotei (IT solutions for large B2B clients)
  in the Kotei visual identity. One page: header, hero with the red arm motif
  and client cities, solutions list, "What's next" cards, mailto contact,
  footer. See `documentation/features/kotei-company-site/work.md`.
- **Primary users:** Prospective B2B clients and partners.
- **Load-bearing constraint:** Served as static files by GitHub Pages at the
  custom domain `www.kotei.hr` (`CNAME`). No server-side runtime.
- **Related site:** the owner's personal portfolio lives at `car.hr`, served
  from the separate repository `MadRoosterCro/car-hr`. The last portfolio state
  of this repository is tagged `portfolio-final`.

## 2. Platform & Tooling

- **Language:** HTML5, CSS3, and vanilla ES (browser JavaScript, ES2020+).
- **Runtime / target:** Modern evergreen browsers. No transpilation or bundling.
- **Frameworks:** None.
- **Package manager:** `npm` with `package-lock.json`. Used only for dev
  tooling (formatting); nothing is bundled into the page.
- **Build / run:** No build step. Serve statically, e.g.
  `python3 -m http.server` from the repo root, then open `index.html`.
  Production is served by GitHub Pages directly from `main`; merging to `main`
  publishes. `node_modules/` is git-ignored; run `npm install` to restore dev
  tooling.
- **Typecheck:** None.
- **Lint:** None.
- **Formatter:** Prettier (`prettier` devDependency). Config in `.prettierrc`
  (`printWidth 80`, `tabWidth 2`, `semi true`, `singleQuote false`), scope in
  `.prettierignore`. Commands: `npm run format` (write), `npm run format:check`
  (verify). Run during final review, not mid-change.
- **Test runner:** None.

Gaps (as found, not auto-added): no test runner or linter is configured.
Adding either requires user approval and a manifest update.

## 3. Architecture

- **Pattern:** Single static HTML page with progressive enhancement. The page
  is complete without JavaScript.
- **Layers:**
  - `index.html` — page structure and all content.
  - `app.css` — self-hosted `@font-face` rules, brand tokens and site tokens
    (`:root` custom properties), an ink-surface token remap
    (`[data-theme="dark"]`, used by the "What's next" section), shared pieces,
    one block per component, motion.
  - `app.js` — footer year and the IntersectionObserver scroll reveal.
- **Dependency direction:** `app.js` depends on `#year` and `[data-reveal]` in
  `index.html`. No reverse dependency.
- **External resources:** None. Fonts are self-hosted in `fonts/`.
- **Deployment:** Push to `main` on GitHub triggers the GitHub Pages publish
  (legacy branch build with Jekyll). `_config.yml` excludes workflow docs and
  tooling files from the published site.

## 4. Project Structure

- **Topology:** Single package, single repo.
- **Workspace tool:** None.
- **Manifest / docs location:** `PROJECT_MANIFEST.md` and `documentation/` at
  repo root.
- **Top-level folders:**
  - `fonts/` — self-hosted woff2 (SIL OFL): Inter variable (400–600) and
    Outfit variable (used at 500 and 600), latin and latin-ext subsets.
  - `images/brand/` — touch icon and the 1200×630 share image.
  - Root: `favicon.ico`, `kotei-favicon.svg`, `CNAME`.
- **Live entry points:** `index.html`, `app.css`, `app.js`.
- **Config:** `_config.yml` (Jekyll theme, inert for the front-matter-free
  `index.html`, plus the `exclude` list). `package.json`, `.prettierrc`,
  `.prettierignore` for the formatter. `.gitignore` excludes `node_modules/`
  and `.DS_Store`.

## 5. Key Modules & Components

- `index.html` — components in order: `siteHeader` (inline SVG wordmark,
  `siteNav`), `hero` (`heroMotif`, `heroCopy`, `heroReach`), `solutions`
  (`solutionList` of `solutionRow`), `next` (`cardGrid` of `card`), `contact`,
  `siteFooter`. Contract: exposes `#year` and `[data-reveal]` to `app.js`;
  anchors `#top`, `#solutions`, `#next`, `#contact`.
- `app.css` — shared pieces: `container`, `label`, `sectionTitle`,
  `displayTitle`, `lead`, `btn`, `textLink`, `skipLink`. Layout invariant: the
  hero copy column ends 28 px before the red arm's bounding box
  (`--motif-w`, `--motif-overhang`), and the arm is hidden at ≤700 px. Red
  appears only in the logo, the arm, and hover states. Motion is limited to
  `transform` and `opacity`.
- `app.js` — IIFE, `"use strict"`. Sets the footer year; `initReveal()` adds
  `.willReveal` only to `[data-reveal]` elements that start below the viewport
  and reveals each once (threshold 0.1). Skipped without IntersectionObserver
  or under `prefers-reduced-motion: reduce`.

## 6. State & Data Flow

- **Content source:** static HTML. No fetches.
- **State:** none persisted. No cookies or storage. Reveal state is
  per-element (revealed once, then unobserved).

## 7. Dependencies

- **Core toolchain:** `npm` (dev only) hosting the formatter.
- **Runtime dependencies:** None. `app.js` uses only browser APIs.
- **External resources:** None at runtime. Outfit and Inter (SIL OFL) are
  vendored as woff2 files in `fonts/`.
- **Dev dependencies:** `prettier` (formatter). Not shipped to the page.
- **Policy:** Any new dependency requires explicit user approval and a manifest
  update.

## 8. Testing

- **Framework:** None.
- **Boundary:** No automated tests exist.
- Integration/e2e: manual — serve statically and verify in a browser. Layout
  checks that matter: no hero text over the red arm with Outfit loaded, no
  horizontal scroll from 360 to 1920 px.

## 9. Conventions

- **Naming:** camelCase CSS class names and DOM ids, prefixed by component
  (e.g. `heroCopy`, `solutionRow`, `siteFooterInner`).
- **Styling:** values come from tokens in `app.css`; no inline styles.
- **Formatting:** Enforced by Prettier (`.prettierrc`). Run `npm run format`.
- **File organization:** Live page kept as three root files (`index.html`,
  `app.css`, `app.js`).
- **Logging:** none in the live page.
- **Localization:** English only (`lang="en"`).

Cross-project rules (always apply):

- English only in committed artifacts.
- Prefer direct control flow and clear names.
- Keep functions/modules small and single-purpose.
- Use standard language/toolchain features before custom machinery.
- Introduce an abstraction only after repeated real need or an approved
  testability seam.
- Avoid speculative options, unused extension points, and clever one-liners.
- Comments explain why: constraints, trade-offs, invariants, side effects,
  temporary workarounds.
- Do not write comments that restate names, types, or steps visible in the
  code.
- Doc comments belong on public/exported APIs only when they add contract,
  units, ranges, side effects, failure modes, examples, or migration notes.
- TODO format: `TODO(scope): action` with ticket when one exists.

## 10. Technical Decisions & Constraints

- **Static-only hosting (GitHub Pages, `www.kotei.hr`).** Trade-off: zero
  backend cost and simple deploys, at the price of no server-side logic and no
  HTTP redirects.
- **Two repositories for two domains.** `www.kotei.hr` is this repository;
  `car.hr` is `MadRoosterCro/car-hr`. Trade-off: no DNS or hosting change and
  independent deploys; shared brand assets are copied, not linked.
- **The approved design overrides the brand guide where they differ.**
  Trade-off: exact fidelity to `kotei-naslovna.html`; some sizes sit outside
  the brand type scale and live as site tokens.
- **Vanilla JS with no build step.** Trade-off: no tooling to maintain and
  instant deploys, at the cost of no templating; components are HTML sections
  with matching CSS blocks.
- **Prettier via npm for formatting.** Trade-off: consistent style and a
  `format:check` gate, at the cost of `npm`/`node_modules` (dev only).
- **No test or lint tooling.** Trade-off: minimal friction for a one-page
  site; the cost is no automated safety net. Adding either is a user-approved
  decision.
