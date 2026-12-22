---
title: Location
defines: location
fields:
  flag: { kind: media }
  kind:
    kind: choice
    label: Kind of place
    options: [country, region, city, metro area, island, body of water, landmark, other]
    required: true
  part of: { kind: link, to: location }
  wplace regions: { kind: text }
  # A url until the wplace-location kind exists (wikiplace.live#4). That kind reads the same link, so pages keep theirs.
  where: { kind: url, label: Wplace link }
navboxes:
  - { title: Places here, from: location, via: part of, groupBy: kind }
  - { title: Artworks, from: artwork, via: location, groupBy: status }
  - { title: Events and conflicts, from: community event, via: [locations, front], sortBy: starts, order: descending }
---

Use this type for a place on the map, from a whole country to one numbered region.

- **Part of** is the next bigger place, so Paris is part of France.
- **Wplace regions** are the numbered regions the game shows, such as Paris #5.
- **Wplace link** shows where it is. In the game, click a pixel there, press **Share** and copy the link.
- **Flag** is for countries.
