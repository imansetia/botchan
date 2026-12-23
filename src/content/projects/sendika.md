---
title: Sendika
number: 9
summary: 'A personal AI agent in one small Rust program. Talk to it from a terminal, a web dashboard or Telegram; it asks before it acts.'
date: 2026-12-05
facts:
  - { label: Size, value: 'One binary of about 8 MB' }
  - { label: Memory, value: 'About 9 MB idle and 16 MB at its peak, measured by a script in the project' }
  - { label: Built with, value: 'Rust, SQLite; the dashboard is inside the binary' }
  - { label: Works with, value: 'Any model that speaks the OpenAI chat format' }
# Put back when the repository is public: - { label: Code, href: 'https://github.com/imansetia/sendika' }
links: []
snippet: |-
  $ cargo build --release   # target/release/sendika
  $ cargo test
  $ scripts/measure-rss.sh  # checks the memory limits
caption: "Build, test and measure, from the project's README."
---

Sendika runs on a small Linux server and keeps the same memory and skills whether you reach it from a terminal, a browser or Telegram.

Running a command, saving a skill or writing outside its folder always waits for permission. A request with no answer for five minutes counts as a no, and a restart never counts as a yes.

Text that comes from the web is wrapped and marked as foreign. While such text is in play, opening an address that neither the owner nor an earlier result supplied needs permission too.
