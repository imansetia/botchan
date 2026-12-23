---
title: Ratchet
number: 4
summary: 'Your coding agent says "done"; Ratchet makes it prove it. Every step that improves the score is committed, every other step is undone, and a step that edits the check is refused.'
date: 2026-11-21
facts:
  - { label: Real run, value: 'A 4 KB chess engine: +70.4 Elo kept, proven by an SPRT over 190 games' }
  - { label: Works with, value: 'Claude Code (plugin), Codex, any agent that reads SKILL.md' }
  - { label: Built with, value: 'One Python file; Python 3.9+ and git, no dependencies' }
  - { label: Licence, value: MIT }
links:
  - { label: Code, href: 'https://github.com/imansetia/ratchet' }
image: /art/work-ratchet.svg
imageSize: [900, 546]
imageAlt: 'A ratchet run: the score goes 4 to 0, a step with no gain is undone, a step that breaks an old feature is caught, and an attempt to edit the test is blocked'
caption: 'examples/demo.sh, from the project: score 4 to 0, one bad idea undone, one regression caught, one cheat blocked.'
detailImage: /art/work-ratchet-how-it-works.svg
detailImageAlt: 'How Ratchet works: the agent writes a check, ratchet.py init locks it, then each small change goes through ratchet.py try: committed if the score improves and guards pass, otherwise undone.'
detailCaption: 'The loop: every step is scored against locked checks and guards before anything is committed.'
---

Give the agent a goal and a command that scores it. The agent works in small steps, and one command, `ratchet.py try`, decides each one: it checks that no locked file changed, runs the checks, and resets the tree at once when there is no gain. A step that is better and still passes every guard (the old tests, typecheck, lint) is committed, one commit per win.

The agent never writes a score itself. Every step goes into a log on disk, so a run survives a compacted context and the branch only ever holds proven steps.

Any goal that a command can measure works: failing tests from an audit, milliseconds, bundle bytes, or output that must match a real tool byte for byte.
