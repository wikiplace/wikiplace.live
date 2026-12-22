---
title: Motif
defines: motif
fields:
  image: { kind: media }
  origin: { kind: text, label: Comes from }
  first seen: { kind: link, to: artwork, label: First seen in }
  first seen on: { kind: date }
  related: { kind: links, to: motif }
navboxes:
  - { title: Artworks with it, from: artwork, via: motifs, groupBy: status }
---

Use this type for a symbol or meme that shows up in many artworks, such as a character or a flag. Name it under **Motifs** on an artwork, and the artwork shows up here by itself.

**Comes from** is where the motif started, in one line.
