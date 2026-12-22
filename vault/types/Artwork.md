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
    hint: How the artwork is doing now
  # A url until the wplace-location kind exists (wikiplace.live#4). That kind reads the same link, so pages keep theirs.
  where: { kind: url, label: Wplace link, required: true, hint: "Click a pixel of the artwork in the game, press Share and copy the link" }
  location: { kind: link, to: location }
  artists: { kind: links, to: painter, section: Made by }
  alliance: { kind: link, to: alliance, section: Made by }
  community: { kind: link, to: community, section: Made by }
  event: { kind: link, to: [official event, community event], label: Made for the event, section: Made by }
  size: { kind: text, label: Width × height, section: Details, hint: "In pixels, such as 120×80" }
  pixels: { kind: number, label: Number of pixels, section: Details }
  motifs: { kind: links, to: motif, section: Details }
  reference: { kind: media, label: Template image, section: Details, hint: "The overlay it was painted from" }
  started: { kind: date, section: History }
  finished: { kind: date, section: History }
  timelapse: { kind: url, section: History, hint: "A link from Wplace Museum, wplace.museum" }
  restorations:
    kind: records
    section: History
    fields:
      date: { kind: date }
      by: { kind: link, to: [alliance, painter], label: Restored by }
      note: { kind: text }
---

Use this type for one artwork on the map. When something happens to the artwork, change its **Status** too.
