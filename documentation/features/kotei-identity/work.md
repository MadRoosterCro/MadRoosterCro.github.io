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
- No global dark theme. Dark tokens are scoped to the SpecLine card through
  `data-theme="dark"`.
- Section labels become `h2`, roles `h3`, engagements `h4`; a "Skip to content"
  link is added.
- Fonts (Outfit 600, Inter 400–600 variable; SIL OFL) are downloaded from
  Google Fonts and self-hosted. No new npm dependency.
- One local commit per step on `feat/kotei-identity`; no push.

## Default decisions (reason recorded)

- Logo box is 35px tall (30px letter height, 87px wide). `BRAND.md` asks for
  24–32px height and an 80px minimum width, which conflict when "height"
  includes the SVG padding; letter height was used.
- Hero copy precedes the portrait on mobile so the `h1` is in the first
  viewport.
- `aria-live` on `#positions` replaced by `aria-busy`: a list that loads once
  should not be announced in full.
- Decorative arrows are wrapped in `aria-hidden` spans.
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
- Lighthouse 12 against `python3 -m http.server` (local, simulated throttling):

  | Run     | Perf before | Perf after | A11y before | A11y after | LCP before | LCP after |
  | ------- | ----------- | ---------- | ----------- | ---------- | ---------- | --------- |
  | Mobile  | 75          | 100        | 94          | 100        | 24.8 s     | 1.3 s     |
  | Desktop | 78          | 100        | 94          | 100        | 4.3 s      | 0.3 s     |

  CLS 0 and TBT 0 ms before and after. Page weight 4718 KB → 121 KB (mobile).

- Scripted checks at 360, 768, 1280 px: no horizontal overflow, every link at
  least 44×44 px, smallest text 14 px, heading order `h1 > h2 > h3 > h4`.
- `prefers-reduced-motion: reduce`: reveal is an opacity-only 0.3 s fade.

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
