---
title: Conflict
defines: conflict
extends: community event
fields:
  # Inherited fields come before a type's own. In a section of their own, these three come last.
  kind: { section: Also }
  locations: { label: Other places, section: Also }
  participants: { label: Others involved, section: Also }
  scale: { kind: choice, options: { war: red, operation: orange, incident: amber } }
  part of: { kind: link, to: conflict, label: Part of the war }
  belligerents:
    kind: records
    label: Sides
    fields:
      side: { kind: text, label: Name of the side }
      alliances: { kind: links, to: alliance }
      communities: { kind: links, to: [community, coalition], label: Communities and coalitions }
      leaders: { kind: links, to: painter }
  front: { kind: links, to: location, label: Fought over }
  cause: { kind: text }
  result: { kind: choice, options: { decisive: green, stalemate: neutral, ceasefire: blue, ongoing: amber } }
  victor: { kind: text, label: Won by }
  artworks lost: { kind: links, to: artwork }
  artworks won: { kind: links, to: artwork }
---

Use this type for a fight over territory between alliances or communities. Everything else that painters start is a [[types/Community event|Community event]].

- **Sides** has one entry for each side. The conflict then shows up on the page of every alliance, community and coalition you name there.
- **Part of the war** links an operation to the longer war it belongs to.
- **Won by** is the name you gave the winning side.
- **Others involved** is for groups and painters who weren't on a side.
