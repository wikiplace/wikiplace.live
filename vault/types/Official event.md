---
title: Official event
defines: official event
fields:
  image: { kind: media }
  kind: { kind: choice, label: Kind of event, options: [competition, season, collaboration, maintenance, other] }
  starts: { kind: date, required: true }
  start time: { kind: text, hint: "With a time zone, such as 16:00 UTC" }
  ends: { kind: date, required: true }
  end time: { kind: text, hint: "With a time zone, such as 18:00 UTC" }
  # A url until the wplace-location kind exists (wikiplace.live#4). That kind reads the same link, so pages keep theirs.
  where: { kind: url, label: Wplace link, section: Details, hint: "Click a pixel of the event canvas in the game, press Share and copy the link" }
  canvas size: { kind: text, section: Details }
  rewards: { kind: text, section: Details, hint: "In one line. Explain the rest in the article" }
  rules: { kind: text, section: Details, hint: "In one line. Explain the rest in the article" }
  release: { kind: link, to: release, label: Came with the update, section: Details }
  announcement: { kind: url, section: Details }
navboxes:
  - { title: Artworks made for it, from: artwork, via: event, groupBy: status }
---

Use this type for an event Wplace runs. If painters started it, it is a [[types/Community event|Community event]].
