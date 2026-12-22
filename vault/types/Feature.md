---
title: Feature
defines: feature
fields:
  category: { kind: choice, label: Part of the game, options: [painting, economy, social, map, account, moderation], required: true }
  status: { kind: choice, options: { live: green, beta: blue, removed: neutral } }
  introduced: { kind: link, to: release, label: Added in }
navboxes:
  - { title: Updates that changed it, from: release, via: features, sortBy: date, order: descending }
---

Use this type to explain how one part of the game works, such as charges, Droplets, flags or levels. Say what it does and how to use it in the article.
