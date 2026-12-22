---
title: Community event
defines: community event
fields:
  kind: { kind: choice, label: Kind of event, options: [trend, raid, collaboration, migration, griefing, other] }
  starts: { kind: date }
  ends: { kind: date }
  locations: { kind: links, to: location }
  participants: { kind: links, to: [alliance, community, painter] }
  outcome: { kind: text }
navboxes:
  - { title: Artworks, from: artwork, via: event, groupBy: status }
---

Use this type for something painters started: a trend, a raid, a collaboration, a move to another place or a wave of griefing. If alliances or communities fought over territory, it is a [[types/Conflict|Conflict]].

**Outcome** is how it ended, in one line.
