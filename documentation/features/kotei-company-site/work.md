# Feature: Kotei company site

Slug: kotei-company-site

## Related artifacts

- Approved design: `kotei-naslovna.html`, supplied by the owner; not committed.
- Brand package: `KOTEI-logo-paket.zip` (`za-web/BRAND.md`, `za-web/tokens.css`),
  supplied by the owner; not committed.
- `PROJECT_MANIFEST.md` §1–§10.
- Supersedes `documentation/features/site-redesign/work.md` and
  `documentation/features/kotei-identity/work.md` for this repository.
- Last portfolio state: git tag `portfolio-final`.

## Goal

Replace the personal portfolio served at `www.kotei.hr` with the Kotei company
homepage from the approved design. `car.hr` keeps the portfolio and is served
from its own repository (`MadRoosterCro/car-hr`); it is not touched.

## Decisions (owner-approved, 2026-12-10)

- Architecture: keep two repositories. This repository becomes the company
  site; no DNS, certificate, or hosting change.
- Where the design and `BRAND.md` differ, the design wins (logo box 96×36 px,
  type sizes outside the brand scale).
- Portfolio content is removed from this repository: `data/`, `files/`
  (resume PDF and its source), portrait and legacy images, theme switch.
- Outfit is self-hosted as the variable font (one file per subset) because the
  design uses weights 500 and 600.
- No new npm dependency; no linter or test runner added.
- Canonical host stays `https://www.kotei.hr/`.

## Default decisions (reason recorded)

- Meta description and `og:description` reuse the hero lead sentence. Reason:
  no other approved copy exists.
- Solution titles are `h3` and cards are `article` with `h3`; the design used
  `span` and `div`. Reason: heading order requirement.
- Solution numbers are `aria-hidden`; the `ol` carries the order.
- A "Skip to content" link is kept from the previous page. Reason: WCAG 2.4.1.
- Hover colour changes are instant; the button hover red fades in through an
  opacity layer. Reason: animation limited to `transform` and `opacity`.
- Scroll reveal: 0.6 s, 16 px rise, once, only for elements that start below
  the viewport. Disabled under `prefers-reduced-motion: reduce`.
- No hero entrance animation. Reason: the brief asks for scroll reveal and
  hover only; the `h1` is the LCP element.
- Footer year is set by `app.js`, with the design's `2026` as static fallback.
- `_config.yml` excludes workflow docs and tooling files from the Pages build.
  Reason: `CLAUDE.html`, `PROJECT_MANIFEST.html`, and feature docs were served
  publicly at `www.kotei.hr`.
- Horizontal clip is on `main`, not on a wrapper `div` as in the design.

## Files

- `index.html`, `app.css`, `app.js`, `_config.yml`
- `fonts/outfit-latin.woff2`, `fonts/outfit-latin-ext.woff2` (added);
  `fonts/outfit-600-latin*.woff2` (removed)
- Removed: `data/positions.json`, `files/`, all of `images/` except `brand/`
- `PROJECT_MANIFEST.md`
- `documentation/features/kotei-company-site/screenshots/kotei-{360,970,1440}.png`

## Verification

- `npm run format:check`: pass (after `prettier --write index.html`; layout
  checks rerun after formatting, no change).
- `node --check app.js`: pass.
- Design parity: every text node, the hero arm, and section boxes measured in the
  design and the build at 360, 700, 701, 970, 1440, 1920 px with Outfit and
  Inter loaded. Position, size, font size, weight, colour and family match;
  the only delta is the nav baseline (≤1 px before the line-height fix, 0
  after).
- Heading vs hero arm: checked every 20 px from 360 to 1920 px plus 699–701
  with Outfit loaded. No hero text rectangle intersects the arm; smallest gap
  35 px (at 701 px). Arm hidden at ≤700 px.
- No horizontal scroll from 360 to 1920 px (scripted `scrollTo` check).
- Every link at least 44×44 px; smallest text 14 px; heading order
  `h1 > h2 > h3`; one `header`, `nav`, `main`, `footer`.
- Keyboard: 8 focus stops in visual order, each with a 2 px focus ring.
- Contrast (computed): ink/white 19.26, muted/white 6.2, muted/paper 5.63,
  muted-on-ink 9.7, red-strong/white 5.72, red-strong/paper 5.2,
  white/red-strong 5.72.
- Transitions present: `transform 0.2s`, `opacity 0.2s`,
  `opacity, transform 0.6s`.
- Lighthouse through Chrome DevTools MCP (no performance category in that
  tool):

  | Run                    | A11y | Best practices | SEO |
  | ---------------------- | ---- | -------------- | --- |
  | Before, live, mobile   | 100  | 100            | 100 |
  | After, local, mobile   | 100  | 100            | 100 |
  | After, local, desktop  | 100  | 100            | 100 |

- Performance trace, 360 px, Slow 4G, 4× CPU, cold cache:

  | Run           | LCP    | CLS  |
  | ------------- | ------ | ---- |
  | Before, live  | 1.67 s | 0.00 |
  | After, local  | 1.52 s | 0.00 |

## Follow-ups

- "What's next" card copy (2026-12-10, owner request to replace the
  placeholders): "Software for planning, monitoring and running renewable
  energy assets." and "Payment and financial products for businesses and their
  customers." Drafted by the agent, not supplied by the owner; owner confirms
  or rewrites at PR review.
- Inbound mail for `kotei.hr`: MX is `0 kotei.hr.`, whose A records are GitHub
  Pages. Inferred from DNS, not tested by sending mail. The page's only contact
  is `info@kotei.hr`. DNS is not changed by this feature.
- INP is not measurable in the lab. The page has no input handlers; check field
  data after deploy.
- The Lighthouse performance score was not produced (tool limit; a CLI run
  needs a one-off `npx` download).
- The `_config.yml` `exclude` list was not built locally (no Jekyll); confirm
  after deploy that `/CLAUDE.html` returns 404.
- "Before" and "after" compare different pages and different hosts (live
  GitHub Pages vs local static server).
- Old URLs `/files/Dario-Car-Resume.pdf`, `/files/resume.html`,
  `/data/positions.json` return 404 after deploy; GitHub Pages cannot redirect.
- Not tested in Safari or Firefox, or with a screen reader.
- No `robots.txt`, `sitemap.xml`, or web manifest; not in the design or brief.
