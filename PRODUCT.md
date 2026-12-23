# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro (latest stable, static output). No UI framework, no Tailwind. The home page is a three.js scene in its own chunk, loaded after the page can already be read. Fonts are self-hosted through `@fontsource` (Reggae One, Zen Kaku Gothic New). Deployed to GitHub Pages at botchan.tech through GitHub Actions (`withastro/action`, Node 24), with `public/CNAME`. DNS is on Cloudflare and must not be changed.

## Users

Fellow makers who arrive from a link or profile. They come to see what Botchan builds and should leave able to open each project's code.

## Product Purpose

botchan.tech is Botchan's portfolio: a home for finished technology projects. Botchan is the name of the workshop, never of the person behind it. The name is borrowed from Natsume Sōseki's 1906 novel, but the site is about the work, not the book.

## Positioning

This is Botchan. Things get finished here.

## Operating Context

One home page: a journey across a lake with a stop for every project. The opening names no project and lists nothing. Each project then has a stop with a small scene to play with, and the last stop links to GitHub and credits the images. Each project also has its own page at `/projects/[slug]/`, built from `src/content/projects/*.md`.

## Capabilities and Constraints

- The site is anonymous: no real name, campus, major, city, photo, or personal email in text, metadata, or JSON-LD. `author` and copyright use "Botchan".
- Links to github.com/imansetia and to project demos on imansetia.github.io are allowed (Iman confirmed, November 2026). imansetia.page is not linked or featured; it is a personal site.
- Hermes and its infrastructure are never shown, including VMs, IPs, tokens, bot names, and cron.
- Do not fabricate projects, commits, statistics, quotes, or skills. Project facts come from each project's own README or package registry.
- No AI-generated imagery. Every image is a real artwork, scan, or screenshot with a clear licence (public domain or CC0) and is credited in the colophon and CREDITS.md.
- Motion respects `prefers-reduced-motion`; all content is readable without JavaScript and without WebGL (the lake falls back to the still painting).

## Brand Commitments

- Name: Botchan, a stage name borrowed from the novel.
- Voice: calm, honest, a little playful. No claims of expertise.
- The novel gives the name, the ぼっちゃん on the lanterns, and one line at the end of the lake. Nothing more.
- Japanese and painterly, with real artwork as the world. Colour moves slowly from morning to night; never a jump from a calm screen to a loud flat one.

## Evidence on Hand

- Iman's references for this redesign: theboringblog.ai and beautiful-imperfections.com (November 2026); Iman rejected AI-generated comps as "AI slop" and asked for real assets.
- [CREDITS.md](./CREDITS.md) records every asset's source and licence.
- Featured projects (chosen by Iman): Rest in Tabs, Read the Rotate, Roundtable, Ratchet, Frisk, SoFar, History as Graph, Sixth Seat, Sendika (the last four added December 2026 at Iman's request; Sixth Seat, Sendika, and Roundtable were still private repositories when this version went live, so their Code links are left out. When one becomes public, put its link back from the comment in its file under `src/content/projects/`; when all three are, change "Most of it is open." on the home page back to "All of it is open.").

## Product Principles

1. Show the work; every project links to its code.
2. Stay honest: real assets, real facts, nothing invented.
3. One world from top to bottom, and each project does something of its own in it. No repeated cards.
4. Every piece of content works without client-side JavaScript.
5. Keep it simple enough for the owner to understand and maintain.

## Accessibility & Inclusion

Semantic HTML with one `h1` per page, visible focus rings (3px vermilion, offset 4px), text at sufficient contrast on the paper ground, touch targets of at least 44px, a keyboard skip link, and motion that honours `prefers-reduced-motion`.
