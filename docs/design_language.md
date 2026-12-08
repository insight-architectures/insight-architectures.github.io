# Insight Architectures design language

This document describes the visual system of insightarchitectures.com. It follows the structure of
the Xilo marketing site (tokens, quiet components, bands) with Insight Architectures' own brand.

The site implements it in `assets/css/ia-theme.css` (fonts and tokens) and `assets/css/main.css`
(components), on top of Bootstrap 5.3.8 served from `assets/lib`.

## Principles

- **Built, not decorated.** The site is about systems that work in production. Flat surfaces,
  hairline borders and a blueprint grid instead of stock imagery and gradients.
- **Ink first, orange as signal.** Ink navy carries the structure; the logo's orange marks
  nodes, calls to action and key figures, and is never a large surface.
- **Readable and accessible.** Text meets WCAG AA contrast; focus states are visible; motion is
  limited to small hover feedback and is disabled under `prefers-reduced-motion`.

## Color

| Role | Hex | Token | Usage |
|------|-----|-------|-------|
| Ink | `#1B2230` | `--ia-ink` | Headings, dark bands, outline buttons |
| Ink deep | `#121823` | `--ia-ink-deep` | Footer |
| Orange | `#F68712` | `--ia-orange` | The logo's orange: node marks, primary buttons (with ink text, 6.4:1), accents on dark |
| Orange hover | `#F9A65A` | `--ia-orange-hover` | Primary button hover |
| Orange text | `#A65400` | `--ia-orange-text` | Orange as text on light surfaces: links, eyebrows (5.0:1) |
| Orange tint | `#FDEBD6` | `--ia-orange-tint` | Inline code, text selection |
| Background | `#F7F6F3` | `--ia-bg` | Page background |
| Surface | `#FFFFFF` | `--ia-surface` | Cards, white bands |
| Border | `#E5E3DE` | `--ia-border` | Hairlines, card borders |
| Text | `#262B35` | `--ia-text` | Body copy |
| Secondary text | `#5A5F68` | `--ia-text-secondary` | Leads, meta (5.9:1) |
| Dark-band text | `#C9CDD4` | `--ia-dark-text` | Body copy on ink |
| Dark-band muted | `#9AA1AD` | `--ia-dark-muted` | Meta on ink |

`#F68712` is only 2.5:1 on white: never use it for text on light surfaces. Use `--ia-orange-text`.

## Typography

- **IBM Plex Sans** (400, 400 italic, 500, 600, 700) for everything; **IBM Plex Mono** (500) for
  eyebrows, dates and labels. Both are self-hosted under the SIL Open Font License
  (`assets/fonts/ibm-plex`, refreshed by `scripts/vendor-assets.sh`).

| Element | Class | Size | Weight | Tracking |
|---------|-------|------|--------|----------|
| Home headline | `.display-ia` | clamp → 4.25rem | 700 | −0.03em |
| Page headline | `.page-title` | clamp → 3.25rem | 700 | −0.025em |
| Section heading | `.h2-section` | clamp → 2.5rem | 700 | −0.02em |
| Card title | `.card-title-ia` | 1.25rem | 600 | −0.015em |
| Lead | `.lead-ia` | clamp → 1.3rem | 400 | — |
| Body | — | 1.0625rem / 1.65 | 400 | — |
| Eyebrow | `.eyebrow` | 0.78rem mono | 500 | +0.08em, uppercase |

## Recurring motifs

1. **Logo.** Three isometric cubes joined by connectors (`assets/images/logo.svg`; `logo-on-dark.svg`
   for ink backgrounds; `favicon.svg`). The wordmark is "Insight Architectures" in Plex Sans 600 next
   to the mark.
2. **Node eyebrow** (`.eyebrow`). An 8px orange square, one of the logo's cubes, before a mono
   uppercase label. Every section opens with one.
3. **Blueprint grid** (`.blueprint`). A 32px hairline grid behind heroes, page headers and dark bands,
   fading out towards the edges.
4. **Quiet cards** (`.quiet-card`). White, 1px border, 0.875rem radius. Linked cards lift by 3px on
   hover with an orange border and a soft ink shadow.
5. **Dark bands** (`.band-dark`). Full-bleed ink sections for the track record and the final call
   to action, with white headings and orange links.
6. **Node lists.** Small orange squares on a hairline mark list items in the product facts
   (`.product-facts`) and the experience timeline (`.timeline`).
7. **Principles** (`.principle`). Mono orange numbers (01, 02, …) beside each principle on the
   Approach page, separated by hairlines, with an orange-ruled "In practice" line (`.principle-proof`).
8. **Figures** (`.stat-figure`). Large white numbers on ink with the unit or arrow in orange.

## Layout

- **Container** `.container-ia`: max 1140px, 24px side padding.
- **Bands**: alternate background (`#F7F6F3`), white (`.band-white`) and ink (`.band-dark`);
  `.py-band` 5.5rem vertical padding (3.5rem on mobile), `.py-band-lg` 6.5rem for the final CTA.
- **Inner pages** use the `page` layout: a `.page-header` with eyebrow, title and lead over the
  blueprint grid, then content bands.
- **Radius**: 0.5rem for buttons, 0.875rem for cards.

## Components

- **Buttons**: `.btn-ia` (orange, ink text) for the primary action, `.btn-ia-outline` (ink outline,
  white on dark bands) for the secondary one. At most one primary action per section.
- **Card link** (`.card-link`): orange-text label with an arrow that slides on hover.
- **Detail list** (`.detail-list`): mono uppercase labels over ink values, for client and company
  facts.
- **Quote** (`.quote`): white card with an orange left rule, for client reviews.
- **Tags** (`.tag`): mono pill on the page background color.

## Social preview

`docs/social-preview/og-default.html` renders the site-wide preview image
(`assets/images/social/og-default.png`, 1200×630): the logo on ink with the blueprint grid, an
eyebrow and the home headline.
