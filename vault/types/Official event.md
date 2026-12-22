---
title: Official event
defines: official event
fields:
  image: { kind: media }
  kind: { kind: choice, label: Kind of event, options: [competition, season, collaboration, maintenance, other] }
  starts: { kind: date, required: true }
  start time: { kind: text }
  ends: { kind: date, required: true }
  end time: { kind: text }
  # A url until the wplace-location kind exists (wikiplace.live#4). That kind reads the same link, so pages keep theirs.
  where: { kind: url, label: Wplace link, section: Details }
  canvas size: { kind: text, section: Details }
  rewards: { kind: text, section: Details }
  rules: { kind: text, section: Details }
  release: { kind: link, to: release, label: Came with the update, section: Details }
  announcement: { kind: url, section: Details }
navboxes:
  - { title: Artworks made for it, from: artwork, via: event, groupBy: status }
---

Use this type for an event Wplace runs. If painters started it, it is a [[types/Community event|Community event]].

- **Wplace link** shows where the event canvas is. In the game, click a pixel there, press **Share** and copy the link.
- **Start time** and **End time** need a time zone, such as 16:00 UTC.
- **Rewards** and **Rules** are for one line each. Explain the rest in the article.
