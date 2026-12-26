---
title: Cosmetic
defines: cosmetic
fields:
  image: { kind: media, required: true }
  kind: { kind: choice, label: Kind of cosmetic, options: [frame, badge, other], required: true }
  how to get: { kind: choice, options: [droplets, event, achievement] }
  price: { kind: number, label: Price in Droplets }
  event: { kind: link, to: official event }
  rarity: { kind: text }
  introduced: { kind: link, to: release, label: Added in }
---

Use this type for one frame, badge or other item that dresses up a profile.
