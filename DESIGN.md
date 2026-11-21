---
name: Botchan
description: Turner Island — a classic, quietly luxurious portfolio that opens on one real artwork you can turn.
colors:
  paper: "#efe7d3"
  paper-deep: "#e4d9bf"
  mount: "#f7f1e3"
  mount-edge: "#dccfae"
  ink: "#1d1712"
  ink-soft: "#5a4f42"
  ink-code: "#b8ab92"
  gold: "#a8843a"
  vermilion: "#b5402c"
typography:
  display:
    fontFamily: "'Bodoni Moda Variable', Didot, serif"
    fontSize: "clamp(60px, 9vw, 140px)"
    fontWeight: 400
    lineHeight: 0.9
  heading:
    fontFamily: "'Bodoni Moda Variable', Didot, serif"
    fontSize: "clamp(48px, 6vw, 96px)"
    fontWeight: 400
    lineHeight: 1
  work-title:
    fontFamily: "'Bodoni Moda Variable', Didot, serif"
    fontSize: "clamp(40px, 4.4vw, 70px)"
    fontWeight: 400
  numeral:
    fontFamily: "'Bodoni Moda Variable', Didot, serif"
    fontStyle: italic
    fontSize: "20–22px"
  body:
    fontFamily: "'EB Garamond', Garamond, Georgia, serif"
    fontSize: "20px"
    lineHeight: 1.6
  lede:
    fontFamily: "'EB Garamond', Garamond, Georgia, serif"
    fontSize: "22px"
    lineHeight: 1.5
  label:
    fontFamily: "'EB Garamond', Garamond, Georgia, serif"
    fontVariantCaps: all-small-caps
    letterSpacing: "0.14em"
  japanese:
    fontFamily: "'Shippori Mincho', serif"
    writingMode: vertical-rl
  code:
    fontFamily: "ui-monospace, 'Cascadia Mono', Consolas, monospace"
spacing:
  gutter: "clamp(20px, 6vw, 96px)"
  measure: "1320px"
  chapter: "clamp(96px, 11vw, 168px)"
components:
  mount:
    backgroundColor: "{colors.mount}"
    border: "1px solid {colors.mount-edge}"
    padding: "clamp(12px, 1.5vw, 22px)"
  mount-code:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
---

# Design System: Botchan

## Overview

**North star: "Turner Island".** The site opens on one real artwork held up like a museum piece: Utagawa Hiroshige's *Iyo Province, Saijō* (the province of Matsuyama, where *Botchan* is set), floating in front of J.M.W. Turner's *Norham Castle, Sunrise* — Turner being the painter the novel's characters name a pine island after. Drag the print and it turns; scroll and it turns over to the 坊っちゃん title page of the 1907 first edition. After the hero, the novel steps aside and the page becomes a classic portfolio: works mounted like plates, set in a classic book face.

Replaced in November 2026: the previous "museum kertas tinta" world (cream paper, Shippori Mincho headings, Barlow micro-labels, a dark theme) and every rule tied to it.

## Colours

Taken from the artworks, not invented: Turner's haze is the hero's ground (the painting itself, lifted 22% toward paper so type reads), and the rest of the site is Meiji paper and sumi ink.

- **Paper** `#efe7d3` — the page ground everywhere after the hero. **Paper deep** `#e4d9bf` for the colophon and quiet dividers.
- **Mount** `#f7f1e3` with **mount edge** `#dccfae` — the passe-partout around each screenshot, a step brighter than the page.
- **Ink** `#1d1712` — text and the code panel. **Ink soft** `#5a4f42` for captions, numerals and meta.
- **Gold** `#a8843a` — hairlines only: chapter rules, caption rules, link underlines, the turn track. Never a fill, never foil.
- **Vermilion** `#b5402c` — hover, focus, and the dot on the turn track. One per screen.

One light theme; there is no dark mode.

## Typography

- **Bodoni Moda** (variable, optical sizes) for the wordmark, chapter headings, work titles, and italic numerals (*I.*, *No. 01*). It carries the "classic and luxurious" voice; keep it at weight 400.
- **EB Garamond** for everything read: body 20px, ledes 22px, captions 14.5px, and labels as tracked all-small-caps (never a separate sans).
- **Shippori Mincho**, vertical, only for the hero's one Japanese line.
- System monospace only inside the code panel.

## Layout

One column of chapters on full-bleed paper, side gutter `clamp(20px, 6vw, 96px)`, content capped at 1320px. Chapters are separated by a gold hairline and generous air (`clamp(96px, 11vw, 168px)`). A chapter opens with an italic Roman numeral above a large Bodoni heading. Works alternate plate-left / plate-right on a 7:5 grid and stack under 820px, plate first.

## Elevation & Depth

Depth belongs to objects: the hero print casts a soft shadow on the haze, and each mount carries one soft shadow (`0 34px 70px rgba(40,30,15,.18)`). Flat surfaces get hairlines, not shadows.

## Components

- **Hero** — Turner canvas (WebGL shader, slow drift) + Hiroshige sheet with the 1907 verso; drag to turn with inertia, idle sway, scroll-driven flip inside a pinned hero; still `<img>` fallback without WebGL. Captions sit in the bottom corners behind gold rules; the vertical Japanese line sits left.
- **Work** (`src/components/Work.astro`) — a plate (screenshot in a mount, or a code panel for work without a screen) with a caption, then numeral, title, lede, a facts list (small-caps terms), and underlined small-caps links. Used on the home page and, with an `h1`, on each project page.
- **Doors** — full-width Bodoni rows with a small-caps note on the right.
- **Colophon** — the 1907 roundel and the source of every image.

## Motion

GSAP only, orchestrated once: plates rise 70px with a slight rotateX as they enter; text rises 26px; on fine pointers a mount tilts up to 3° toward the cursor. Everything is skipped under `prefers-reduced-motion`.

## Do's and Don'ts

- **Do** use only real, licensed artworks, scans and screenshots, and credit each one.
- **Do** keep the novel inside the hero; the portfolio talks about the work.
- **Don't** generate images with AI, fake textures with filters, or add gold as a fill.
- **Don't** add a second accent colour or a sans-serif.
