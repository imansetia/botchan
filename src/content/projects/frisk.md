---
title: Frisk
number: 5
summary: 'Frisk the repo before you install it: a zero-execution security scanner for GitHub repos, MCP configs, and AI agent skills. It only reads text.'
date: 2026-11-26
facts:
  - { label: Eval, value: '25 popular repos scanned; 0 unexplained DANGEROUS, median 5.1 s' }
  - { label: Built with, value: 'TypeScript, Node 22+; 300+ tests with a zero-execution guard' }
  - { label: Released, value: 'On npm as friskr, plus a local web UI and GitHub Action' }
  - { label: Licence, value: MIT }
links:
  - { label: Code, href: 'https://github.com/imansetia/frisk' }
  - { label: npm, href: 'https://www.npmjs.com/package/friskr' }
image: /art/work-frisk.svg
imageSize: [900, 500]
imageAlt: 'A Frisk scan of a malicious MCP repository: score 0/100 DANGEROUS, flagging a postinstall remote exec hook, invisible Unicode tag prompt injection in SKILL.md, and a root-level MCP filesystem server'
snippet: |-
  $ npx friskr scan https://github.com/owner/repo
  $ npx friskr scan . --patch   # unified diff fixes
  $ npx friskr serve            # local web UI on 127.0.0.1:4873
caption: "Sample scan output from the project's README: three critical/high findings caught without executing a byte."
---

Frisk checks a GitHub tarball or local folder across four modules before you install a package or open a repo in an AI editor: install-time hooks and droppers, AI agent and MCP prompt injections (including invisible Unicode Tag characters), GitHub Actions triggers and leaked secrets, and known dependency malware or typosquats via OSV. It never runs, installs, or imports anything from the target repo. Even its own test suite enforces that `src/` never executes code or writes files.

Every scan starts at 100 and scores findings into `SAFE`, `CAUTION`, or `DANGEROUS`. For mechanical hygiene issues, like stripping invisible characters, narrowing MCP filesystem roots, pinning unpinned actions, or moving inline secrets to environment variables, `--patch` prints a unified diff you review and apply yourself, while optional `--ai` Gemini triage labels findings without ever altering the score or verdict.

You can run it from the terminal (`npx friskr scan`), launch the loopback-only local web UI (`npx friskr serve` on `127.0.0.1:4873` so scanned code never passes through someone else's server), or wire it into pull requests as a GitHub Action.
