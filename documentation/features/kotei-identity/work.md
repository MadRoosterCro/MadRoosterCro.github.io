# Feature: Kotei visual identity

Slug: kotei-identity

## Related artifacts

- Brand package: `KOTEI-logo-paket.zip` (`za-web/BRAND.md`, `za-web/tokens.css`,
  `za-web/kotei-natpis.svg`), supplied by the owner; not committed.
- `PROJECT_MANIFEST.md` §2–§7.
- Supersedes the visual layer of `documentation/features/site-redesign/work.md`.

## Goal

Restyle the existing one-pager to the Kotei identity without changing copy,
page structure, routes, or behavior.

## Decisions (owner-approved, 2026-12-03)

- Header shows only the Kotei wordmark (inline SVG); the name stays in the
  footer, `<title>`, and portrait alt text.
- Theme switch in the footer (moved from the header on owner request) with
  Light / Dark / System (owner request after
  first review; replaces the earlier "no global dark theme" decision). System
  is the default; the choice is stored in `localStorage` under `theme`. An
  inline `<head>` script sets `data-theme="dark"` on `<html>` before first
  paint. The SpecLine card keeps its own `data-theme="dark"` and steps up to
  `--color-bg-alt` on a dark page.
- Theme motion (owner request): sliding thumb (`transform`, 0.24 s), icon
  scale/turn (0.3 s), and a 0.3 s page cross-fade through the View Transitions
  API where supported. Reduced motion keeps only the cross-fade.
- Section labels become `h2`, roles `h3`, engagements `h4`; a "Skip to content"
  link is added.
- Fonts (Outfit 600, Inter 400–600 variable; SIL OFL) are downloaded from
  Google Fonts and self-hosted. No new npm dependency.
- One local commit per step on `feat/kotei-identity`; no push.

- Premium pass (owner request "everything that gives a premium look", no copy
  changes): grayscale portrait, 96px section spacing, full-bleed contact band,
  experience dates in the 220px label column, `aria-current` on the nav link of
  the section in view, header hairline only after scroll, staggered hero
  entrance (0.42 s, last delay 0.18 s), brand `::selection`, and a 1200×630
  share image (`images/brand/og-kotei.png`) with `og:image` meta.

- Copy pass (owner request: no em dashes, filler, or AI-sounding phrasing):
  hero lead, about statement, SpecLine body, and meta description rewritten;
  footer reduced to "© <year> Dario Car"; client/title separator is "·" and
  date ranges use an en dash. `data/positions.json` unchanged.

- Resume PDF rebuilt in the Kotei identity (owner report: the download was
  still the old design). Source `files/resume.html`, printed with headless
  Chrome; command in `PROJECT_MANIFEST.md` §2. Contact, skills, languages and
  interests copied from the previous PDF; profile and SpecLine text rewritten
  without em dashes. Verified: one A4 page, Outfit and Inter embedded, no em
  dash in extracted text.

## Default decisions (reason recorded)

- Theme preference is persisted in `localStorage`. Reason: a three-way switch
  that forgets the choice on reload is not usable; source: owner request for a
  light/dark/system switch. Persistence trigger named to the owner in the
  report.
- Icon color flips with a zero-duration, delayed transition instead of an
  animated color, to keep animation limited to `transform` and `opacity`.

- Logo box is 35px tall (30px letter height, 87px wide). `BRAND.md` asks for
  24–32px height and an 80px minimum width, which conflict when "height"
  includes the SVG padding; letter height was used.
- Hero copy precedes the portrait on mobile so the `h1` is in the first
  viewport.
- `aria-live` on `#positions` replaced by `aria-busy`: a list that loads once
  should not be announced in full.
- Decorative arrows are wrapped in `aria-hidden` spans.
- "Resume" lost its permanent underline so it cannot be mistaken for the
  current-section indicator.
- Hero entrance starts at opacity 0.1, not 0: Chrome ignores fully transparent
  paints for LCP.
- `og:image` uses the absolute `https://www.kotei.hr/` URL from `CNAME`.
- Reveal stagger removed; only elements below the fold are hidden, so the page
  renders fully without JavaScript.
- Metric-matched fallback fonts were not added: CLS measured 0 without them and
  no verified override values exist for Outfit.
- Only `transform` and `opacity` are transitioned; color changes are instant.

## Files

- `index.html`, `app.css`, `app.js`
- `favicon.ico`, `kotei-favicon.svg`, `images/brand/kotei-ikona-tamna-180px.png`
- `fonts/inter-latin.woff2`, `fonts/inter-latin-ext.woff2`,
  `fonts/outfit-600-latin.woff2`, `fonts/outfit-600-latin-ext.woff2`
- `images/dario-{640,960,1280}.{avif,webp}`, `images/dario-960.jpg`

## Verification

- `npm run format:check`: pass.
- Lighthouse 13.7.0 (one-off `npx`, owner-approved, not in the lockfile) against `python3 -m http.server` (local, simulated throttling):

  | Run     | Perf before | Perf after | A11y before | A11y after | LCP before | LCP after |
  | ------- | ----------- | ---------- | ----------- | ---------- | ---------- | --------- |
  | Mobile  | 75          | 100        | 94          | 100        | 24.8 s     | 1.3 s     |
  | Desktop | 78          | 100        | 94          | 100        | 4.3 s      | 0.3 s     |

  CLS 0 and TBT 0 ms before and after. Page weight 4718 KB → 121 KB (mobile).

- Scripted checks at 360, 768, 1280 px: no horizontal overflow, every link at
  least 44×44 px, smallest text 14 px, heading order `h1 > h2 > h3 > h4`.
- `prefers-reduced-motion: reduce`: reveal is an opacity-only 0.3 s fade.
- Theme switch: scripted checks for system-dark, system-light, manual dark and
  manual light (attribute, stored value, computed background). Dark-theme
  contrast computed from tokens: text 19.26, muted 9.70 / 8.72 on alt, accent
  text 5.90 / 5.30 on alt, red headline word 4.47 (large text).
- Lighthouse after the theme switch (light theme; Lighthouse cannot emulate
  dark): 100 / 100 on mobile and desktop.

## Follow-ups

- INP is not measurable in the lab; TBT 0 ms is the proxy. Check field data
  after deploy.
- Line length is 45–75 characters on desktop; at 360 px it is about 30–36,
  which no 16px+ size can avoid.
- GitHub Pages serves a fixed 10-minute cache TTL; the Lighthouse cache audit
  cannot be fixed there.
- `images/dario.png` (4.7 MB) and the legacy images are no longer referenced by
  the page but remain in the repo.
- Not tested in Safari or Firefox, or with a screen reader.
- Lighthouse after the premium pass: 100 / 100 mobile and desktop, LCP 1.3 s /
  0.3 s, CLS 0.
- Owner-supplied content would add more than further styling: client logos,
  testimonials with name and title, outcome numbers, a visible email address.
