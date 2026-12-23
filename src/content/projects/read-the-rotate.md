---
title: Read the Rotate
number: 2
summary: 'A booth mini game: you see a pro VALORANT round on a radar, call the site before the plant, then watch the round play out. Twenty rounds, about four minutes.'
date: 2026-11-21
facts:
  - { label: Made for, value: "Cloud9 × JetBrains: Sky's The Limit Hackathon 2026" }
  - { label: Built with, value: 'Phaser 4, TypeScript; a Python data pipeline' }
links:
  - { label: Code, href: 'https://github.com/imansetia/read-the-rotate' }
  - { label: Play demo, href: 'https://imansetia.github.io/read-the-rotate/' }
image: /art/work-read-the-rotate.jpg
imageSize: [1200, 900]
imageAlt: 'Read the Rotate: an LED-style title over a radar with attackers in red, defenders in blue and sites A and B'
caption: The attract screen, replaying a demo round (made-up data).
---

Each round shows the radar for six seconds, 12 to 30 seconds before the plant. Attackers and defenders are magnets; a dotted ring marks where a player was last seen, and a question mark means the sighting is too old to trust. Click a site to call it, then the rest of the round replays at four times speed.

At the booth, the menu replays a random round, a top-ten score asks for three initials, and the game walks back to the menu after thirty idle seconds.

The pro rounds come from hackathon match data that may not be shared, so the public build ships only an invented demo pack.
