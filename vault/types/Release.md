---
title: Release
defines: release
fields:
  date: { kind: date, required: true }
  version: { kind: text }
  features: { kind: links, to: feature }
  colours: { kind: links, to: colour, label: New colours }
  events: { kind: links, to: official event }
  announcement: { kind: url }
---

Use this type for one Wplace update. **Features** are the ones it added or changed, and each of them then lists this update by itself.
