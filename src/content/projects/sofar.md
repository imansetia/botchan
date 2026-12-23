---
title: SoFar
number: 6
summary: 'Ask about the book you are reading and get answers that only use the chapters you have already read.'
date: 2026-12-09
facts:
  - { label: Spoiler guard, value: 'Every read filters on the chapter; if nothing matches, no model is called' }
  - { label: Demo book, value: 'Botchan by Natsume Sōseki, eleven chapters, public domain' }
  - { label: Built with, value: 'Python 3.10+, Relate by Neo4j, Streamlit' }
links:
  - { label: Code, href: 'https://github.com/imansetia/sofar' }
snippet: |-
  $ git clone https://github.com/imansetia/sofar && cd sofar
  $ pip install -r requirements.txt
  $ python -m pytest -q   # the spoiler tests
caption: "From the project's README: the tests run a two-chapter story with a twist in chapter 2."
---

You put a novel down for two weeks and forget who Red Shirt is. Searching the web means reading spoilers, and a chatbot has already read the ending.

SoFar keeps a story graph in which every character, nickname, fact, relationship and event carries the chapter where the reader first learns it. Every query stops at your chapter, so nothing later can reach the answer. A name that appears later in the book and a name that does not exist get exactly the same reply, so even the reply gives nothing away.

With an API key, a language model only rephrases the facts the graph returned. Without one, SoFar prints those facts directly and works offline.
