---
name: Botchan
description: The Lake — one painted lake you travel across, with a small playable scene for every project.
colors:
  mist: "#e3e8ea"
  mist-deep: "#d2dade"
  mount: "#f6f7f4"
  mount-edge: "#c3ccd2"
  ink: "#1b2240"
  ink-soft: "#4a5272"
  cream: "#f3ead2"
  line: "#8a97b5"
  lamp: "#ffd98a"
  vermilion: "#b0361f"
typography:
  display:
    fontFamily: "'Reggae One', Georgia, serif"
    fontWeight: 400
    lineHeight: 1.02
  body:
    fontFamily: "'Zen Kaku Gothic New', system-ui, sans-serif"
    fontWeight: 500
    fontSize: "18px"
    lineHeight: 1.55
---

# Design System: Botchan

## Overview

**North star: "The Lake".** The home page is J.M.W. Turner's *Norham Castle, Sunrise* used as a real place. Its sky and water fill the screen, five paper lanterns spell ぼっちゃん, and scrolling moves a camera across the water while the hour changes. Every project is a stop on the way, and every stop is something you can touch.

Replaced in December 2026: "Turner Island" (cream paper, Bodoni Moda, plates left and right).

## Colour

- The painting carries the colour. `hours` in `src/scripts/lake-scene.js` grades it once per stop: morning, mist, noon, late gold, dusk, blue hour, before first light, sunrise, clear forenoon, still afternoon, morning again. Neighbouring stops blend, so no screen jumps.
- Text is **ink** by day and **cream** after dusk (`.cream` on a section). A soft veil in the shader sits behind the text and keeps it readable.
- **Vermilion** and **lamp** yellow belong to the lanterns, hover and focus.
- Project pages use the same painting far away under **mist**. One light theme.

## Typography

- **Reggae One** for the mark, titles and the lanterns. One weight, never faked bold or italic.
- **Zen Kaku Gothic New** 500 for reading, 700 for status lines and buttons. Only Latin files ship; the lanterns load one small kana file (`src/styles/lake.css`).

## Layout

Each stop is 175vh: 75vh of rest with the text pinned, then one screen of travel. Text alternates sides with the scene opposite it. For anyone in a hurry, "Work" in the header opens `/projects/`: every project on one plain page, with the first sentence of its summary, the first of its `facts` as proof, and its links. Put the strongest fact first. On tall screens the scene moves up and the text sits at the bottom.

## Scenes

| Stop | What it does |
|---|---|
| Rest in Tabs | Stones cut like browser tabs; click one and it wakes |
| Read the Rotate | Five red lamps cross a radar; call A or B before they arrive |
| Roundtable | A boat takes the task from the table and brings it back |
| Ratchet | A wheel and pawl step through the six real steps of `examples/demo.sh` |
| Frisk | Your lamp shows hidden ink on an invented README |
| SoFar | Nicknames from *Botchan* turn over in the chapter where the novel first uses them |
| History as Graph | One island, Mataram, comes apart at the treaties of 1755 and 1757 while the family threads hold |
| Sixth Seat | A sixth lantern sits beside a five-seat draft bench. More games fill the sign: no rate at 2, a count at 7, a percentage at 12, the last two with their interval |
| Sendika | A boat waits at a water gate. Approve and the gate opens for that one trip; refuse and it turns back |

A new project needs an entry in `stops` (`src/pages/index.astro`), a place and an action in `lake-scene.js`, an hour, and a camera position in `stop`.

On phones the stops are composed for a screen 844px tall. `aim()` in `lake-scene.js` lifts the water line and steps the camera back when the address bar or a short screen moves the text up, so a new scene should stay about as tall as the others. The oldest Safari checked is iOS 14.2: `cssTarget` in `astro.config.mjs` keeps media queries in the form it reads, `.at()` must not be used in the scene, and flex rows space their items with margins because `gap` only works in grids there.

## Motion

- Everything pauses with the Pause button and when the tab is hidden. With `prefers-reduced-motion` nothing moves by itself: the camera cuts from stop to stop and each interaction shows its result at once.
- Slow devices lose resolution, never position: the camera always keeps up with the text.
- Without WebGL or JavaScript the painting stays still, the text and links remain, and the play buttons are not shown.

## Do's and Don'ts

- **Do** give each project its own interaction. **Don't** repeat a card.
- **Do** use real artworks and credit them. **Don't** use AI-generated images.
- **Don't** put project names or a list of what gets made in the opening.
- **Don't** place a flat, loud colour block after the lake.
