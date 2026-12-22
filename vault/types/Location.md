---
title: Location
defines: location
fields:
  flag: { kind: media, hint: "Only for countries" }
  kind:
    kind: choice
    label: Kind of place
    options: [country, region, city, metro area, island, body of water, landmark, other]
    required: true
  part of: { kind: link, to: location, hint: "The next bigger place, such as France for Paris" }
  wplace regions: { kind: text, hint: "The numbered regions the game shows, such as Paris #5" }
  # A url until the wplace-location kind exists (wikiplace.live#4). That kind reads the same link, so pages keep theirs.
  where: { kind: url, label: Wplace link, hint: "Click a pixel there in the game, press Share and copy the link" }
navboxes:
  - { title: Places here, from: location, via: part of, groupBy: kind }
  - { title: Artworks, from: artwork, via: location, groupBy: status }
  - { title: Events and conflicts, from: community event, via: [locations, front], sortBy: starts, order: descending }
---

Use this type for a place on the map, from a whole country to one numbered region.
