---
title: Painter
defines: painter
fields:
  avatar: { kind: media }
  wplace name: { kind: text }
  wplace id: { kind: text, label: Wplace ID }
  flag: { kind: link, to: location, label: Paints under the flag of }
  painting since: { kind: date }
  favourite colour: { kind: link, to: colour }
  alliances: { kind: links, to: alliance, section: Groups }
  communities: { kind: links, to: community, section: Groups }
  socials:
    kind: records
    label: Accounts
    section: Elsewhere
    fields:
      platform: { kind: text }
      url: { kind: url, label: Link }
navboxes:
  - { title: Artworks, from: artwork, via: artists, groupBy: status }
  - { title: Tools, from: tool, via: developers }
---

Use this type for your own user page. Only you decide what it says, so don't make a page about another painter. Public figures, such as streamers, are the exception.

Name yourself under **Artists** on an artwork, and it shows up here by itself.
