---
title: Alliance
defines: alliance
fields:
  banner: { kind: media }
  avatar: { kind: media }
  founded: { kind: date }
  status: { kind: choice, options: { active: green, inactive: amber, disbanded: red } }
  dedicated to: { kind: text }
  languages: { kind: text }
  leaders: { kind: links, to: painter, section: Members }
  moderators: { kind: links, to: painter, section: Members }
  member count: { kind: number, label: Number of members, section: Members }
  counted on: { kind: date, section: Members }
  territory: { kind: media, label: Map of the territory, section: Territory }
  # A url until the wplace-location kind exists (wikiplace.live#4). That kind reads the same link, so pages keep theirs.
  hq: { kind: url, label: Wplace link to the HQ, section: Territory }
  countries: { kind: links, to: location, category: "Alliances in {value}", section: Territory }
  regions: { kind: links, to: location, section: Territory }
  coalitions: { kind: links, to: coalition, section: Relations }
  communities: { kind: links, to: community, section: Relations }
  allies: { kind: links, to: alliance, section: Relations }
  rivals: { kind: links, to: alliance, section: Relations }
navboxes:
  - { title: Artworks, from: artwork, via: alliance, groupBy: status }
  - { title: Members, from: painter, via: alliances }
  - { title: Conflicts, from: conflict, via: belligerents, sortBy: starts, order: descending }
---

Use this type for an alliance in the game. A group outside the game is a [[types/Community|Community]], and several alliances working together are a [[types/Coalition|Coalition]].

- **Dedicated to** is what the alliance paints or stands for, in a few words.
- **Counted on** is the day you looked up the number of members, because it changes.
- **Wplace link to the HQ:** in the game, click a pixel of the HQ, press **Share** and copy the link.

Artworks, members and conflicts that name the alliance show up on its page by themselves.
