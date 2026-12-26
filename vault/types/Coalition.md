---
title: Coalition
defines: coalition
extends: community
fields:
  # Each alliance names its coalitions, which fills the list of member alliances.
  alliances: false
  countries: { category: "Coalitions in {value}" }
  regions: { kind: links, to: location }
  territory: { kind: media, label: Map of the territory }
  former members: { kind: links, to: alliance, section: Relations, hint: "Alliances that left" }
  allies: { kind: links, to: [alliance, community, coalition], section: Relations }
  rivals: { kind: links, to: [alliance, community, coalition], section: Relations }
navboxes:
  - { title: Member alliances, from: alliance, via: coalitions }
---

Use this type for alliances that work together and each keep their own leaders. Some people call these factions. If people join it instead of alliances, it is a [[types/Community|Community]].

Don't list the member alliances here. Add the coalition under **Coalitions** on each alliance's page, and the alliance shows up here by itself.
