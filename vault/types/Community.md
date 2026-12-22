---
title: Community
defines: community
fields:
  avatar: { kind: media }
  platform: { kind: choice, options: [discord, twitch, youtube, reddit, other] }
  url: { kind: url, label: Link }
  founded: { kind: date }
  dedicated to: { kind: text }
  languages: { kind: text }
  countries: { kind: links, to: location, category: "Communities in {value}" }
  leaders: { kind: links, to: painter, section: Members }
  moderators: { kind: links, to: painter, section: Members }
  size: { kind: number, label: Number of members, section: Members }
  alliances: { kind: links, to: alliance, section: Relations }
navboxes:
  - { title: Artworks, from: artwork, via: community, groupBy: status }
  - { title: Members, from: painter, via: communities }
  - { title: Events, from: community event, via: participants, sortBy: starts, order: descending }
  - { title: Conflicts, from: conflict, via: belligerents, sortBy: starts, order: descending }
---

Use this type for a group that paints together outside the game's alliances, such as a Discord server, a streamer's fans or a subreddit. If alliances join it instead of people, it is a [[types/Coalition|Coalition]].

- **Link** is where people join or find the group.
- **Dedicated to** is what the group paints or stands for, in a few words.
