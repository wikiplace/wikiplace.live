---
title: Artwork
defines: artwork
fields:
  image: { kind: media, required: true }
  status:
    kind: choice
    options: { in progress: blue, maintained: green, griefed: red, lost: neutral, archived: violet }
    required: true
    category: "{value} artworks"
  # A url until the wplace-location kind exists (wikiplace.live#4). That kind reads the same link, so pages keep theirs.
  where: { kind: url, label: Wplace link, required: true }
  location: { kind: link, to: location }
  artists: { kind: links, to: painter, section: Made by }
  alliance: { kind: link, to: alliance, section: Made by }
  community: { kind: link, to: community, section: Made by }
  event: { kind: link, to: [official event, community event], label: Made for the event, section: Made by }
  size: { kind: text, label: Width × height, section: Details }
  pixels: { kind: number, label: Number of pixels, section: Details }
  motifs: { kind: links, to: motif, section: Details }
  reference: { kind: media, label: Template image, section: Details }
  started: { kind: date, section: History }
  finished: { kind: date, section: History }
  timelapse: { kind: url, section: History }
  restorations:
    kind: records
    section: History
    fields:
      date: { kind: date }
      by: { kind: link, to: [alliance, painter], label: Restored by }
      note: { kind: text }
---

Use this type for one artwork on the map.

- **Status** is how the artwork is doing now. Change it when the artwork does.
- **Wplace link** shows where it is. In the game, click a pixel of the artwork, press **Share** and copy the link.
- **Width × height** is in pixels, such as 120×80.
- **Template image** is the overlay it was painted from.
- **Timelapse** takes a link from [Wplace Museum](https://wplace.museum).
