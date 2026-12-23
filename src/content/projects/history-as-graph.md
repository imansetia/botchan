---
title: History as Graph
number: 7
summary: 'Rulers, marriages, heirs and treaties as a graph with dates on its ties. Pick a day and see the world as it stood.'
date: 2026-12-11
facts:
  - { label: In the graph, value: '451 nodes and 943 edges, each with its source' }
  - { label: Two eras, value: 'Europe, 1815 to 1918, and the partition of Mataram, 1740 to 1800' }
  - { label: Built with, value: 'Python 3.11+, Relate by Neo4j, Cytoscape.js; 68 tests' }
links:
  - { label: Code, href: 'https://github.com/imansetia/history-as-graph' }
image: /art/work-history-as-graph.jpg
imageSize: [1264, 900]
imageAlt: 'History as Graph on 13 February 1755: Hamengkubuwono I, Pakubuwono III and the VOC tied to the Treaty of Giyanti, with a panel listing conflicting birth dates'
caption: 'Mataram on 13 February 1755, the day of the Treaty of Giyanti. The panel shows sources that disagree.'
---

Each reign, marriage and treaty runs from one date to another, so "the world on this day" is a single query. The same graph answers who ruled, who was allied, and how two people on opposite sides of a treaty were related.

When sources disagree, the conflict is never settled in silence. One value is stored, marked as disputed, and shown with the competing versions and where they come from.

The European data is a frozen snapshot of Wikidata. The Mataram data was put together by hand with a source for every entry. Everything runs offline from one file.
