---
title: Release
defines: release
fields:
  date: { kind: date, required: true }
  version: { kind: text }
  features: { kind: links, to: feature, hint: "The ones this update added or changed" }
  colours: { kind: links, to: colour, label: New colours }
  events: { kind: links, to: official event }
  announcement: { kind: url }
---

Use this type for one Wplace update. Each feature you name under **Features** lists the update by itself.
