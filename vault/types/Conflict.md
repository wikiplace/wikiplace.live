---
title: Conflict
defines: conflict
extends: community event
fields:
  # Inherited fields come before a type's own. In a section of their own, these three come last.
  kind: { section: Also }
  locations: { label: Other places, section: Also }
  participants: { label: Others involved, section: Also, hint: "Groups and painters who weren't on a side" }
  # "Result" and "Won by" say how it ended.
  outcome: false
  scale: { kind: choice, options: { war: red, operation: orange, incident: amber } }
  part of: { kind: link, to: conflict, label: Part of the war, hint: "The longer war it belongs to" }
  belligerents:
    kind: records
    label: Sides
    hint: One entry for each side
    fields:
      side: { kind: text, label: Name of the side }
      alliances: { kind: links, to: alliance }
      communities: { kind: links, to: [community, coalition], label: Communities and coalitions }
      leaders: { kind: links, to: painter }
      artworks lost: { kind: links, to: artwork }
      artworks won: { kind: links, to: artwork }
  front: { kind: links, to: location, label: Fought over }
  cause: { kind: text }
  result: { kind: choice, options: { decisive: green, stalemate: neutral, ceasefire: blue, ongoing: amber } }
  victor: { kind: text, label: Won by, hint: "The name you gave the winning side" }
---

Use this type for a fight over territory between alliances or communities. Everything else that painters start is a [[types/Community event|Community event]].

The conflict shows up by itself on the page of every alliance, community and coalition you name under **Sides**.
