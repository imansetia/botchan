---
title: Rest in Tabs
number: 1
summary: A Chrome and Edge extension that buries idle tabs in a graveyard, so the browser stays light and nothing is lost. One click resurrects them.
date: 2026-11-16
facts:
  - { label: Built with, value: 'TypeScript; 345 unit and property-based tests' }
  - { label: Made for, value: 'Kiroween 2026, built with Kiro' }
  - { label: Privacy, value: 'No account, no backend, nothing leaves the device' }
links:
  - { label: Code, href: 'https://github.com/imansetia/rest-in-tabs' }
  - { label: Demo pages, href: 'https://imansetia.github.io/rest-in-tabs/demo/' }
image: /art/work-rest-in-tabs.jpg
imageSize: [1440, 810]
imageAlt: 'Rest in Tabs: the graveyard view populated with fresh, weathered and crumbling tombstones carrying buried tab epitaphs and causes of death'
caption: 'The graveyard with buried tabs: each stone ages and carries an epitaph and cause of death.'
---

Tabs left unused past the idle threshold (three hours by default) are buried once a minute. The active tab, pinned tabs, tabs playing sound and private windows are never buried.

Every buried tab becomes a tombstone with its title, an epitaph taken from the page itself, and a dry cause of death: "Abandoned at checkout." Stones age from fresh to weathered to crumbling. Resurrect reopens the page; Exorcise deletes the grave for good.

Where the browser's built-in Summarizer is available, epitaphs are rewritten on the device. Graves and settings stay in local storage.
