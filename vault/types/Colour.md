---
title: Colour
defines: colour
fields:
  hex: { kind: colour, label: Colour, required: true }
  index: { kind: number, label: Place in the palette }
  tier: { kind: choice, label: Free or premium, options: { free: green, premium: violet }, required: true }
  price: { kind: number, label: Price in Droplets }
  introduced: { kind: link, to: release, label: Added in }
---

Use this type for one colour of the Wplace palette. Only premium colours have a price.
