# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro (latest stable, static output). No UI framework, no Tailwind. The hero uses three.js (WebGL, loaded as a separate chunk after the page) and GSAP with ScrollTrigger; both were approved by Iman in November 2026 for this redesign. Fonts are self-hosted through `@fontsource` (Bodoni Moda, EB Garamond, Shippori Mincho). Deployed to GitHub Pages at botchan.tech through GitHub Actions (`withastro/action`, Node 24), with `public/CNAME`. DNS is on Cloudflare and must not be changed.

## Users

Fellow makers who arrive from a link or profile. They come to see what Botchan builds and should leave able to open each project's code.

## Product Purpose

botchan.tech is Botchan's portfolio: a home for finished technology projects. The name is borrowed from Natsume Sōseki's 1906 novel, but the site is about the work, not the book. Only the opening (the hero) belongs to the novel's world; everything after it is a plain, classic portfolio.

## Positioning

A workshop for things that don't exist yet. A one-person workshop for small software that gets finished.

## Operating Context

One home page: the hero (Turner's sky, Hiroshige's print of Iyo Province that turns to show the 1907 Botchan page), then **I. Work** (the projects), **II. About**, and **III. Elsewhere**, closed by a colophon of image sources. Each project also has its own page at `/projects/[slug]/`, built from `src/content/projects/*.md`.

## Capabilities and Constraints

- The site is anonymous: no real name, campus, major, city, photo, or personal email in text, metadata, or JSON-LD. `author` and copyright use "Botchan".
- Links to github.com/imansetia and to project demos on imansetia.github.io are allowed (Iman confirmed, November 2026). imansetia.page is not linked or featured; it is a personal site.
- Hermes and its infrastructure are never shown, including VMs, IPs, tokens, bot names, and cron.
- Do not fabricate projects, commits, statistics, quotes, or skills. Project facts come from each project's own README or package registry.
- No AI-generated imagery. Every image is a real artwork, scan, or screenshot with a clear licence (public domain or CC0) and is credited in the colophon and CREDITS.md.
- Motion respects `prefers-reduced-motion`; all content is readable without JavaScript and without WebGL (the hero falls back to a still print).

## Brand Commitments

- Name: Botchan, a stage name borrowed from the novel.
- Voice: calm, honest, a little playful. No claims of expertise.
- The novel lives only in the hero: the 1907 坊っちゃん lettering as the mark, Hiroshige's Iyo print, Turner (the painter the novel's characters name an island after), and one line of Botchan's own words.
- Japanese, classic, and quietly luxurious: classic book typography, real artworks, gold only as hairlines.

## Evidence on Hand

- Iman's references for this redesign: theboringblog.ai and beautiful-imperfections.com (November 2026); Iman rejected AI-generated comps as "AI slop" and asked for real assets.
- [CREDITS.md](./CREDITS.md) records every asset's source and licence.
- Featured projects (chosen by Iman): Rest in Tabs, Read the Rotate, Roundtable, Ratchet, Frisk.

## Product Principles

1. Show the work; every project links to its code.
2. Stay honest: real assets, real facts, nothing invented.
3. One world owns the opening; the portfolio stays quiet and readable.
4. Every piece of content works without client-side JavaScript.
5. Keep it simple enough for the owner to understand and maintain.

## Accessibility & Inclusion

Semantic HTML with one `h1` per page, visible focus rings (1px vermilion, offset 4px), text at sufficient contrast on the paper ground, touch targets of at least 44px, a keyboard skip link, and motion that honours `prefers-reduced-motion`.
