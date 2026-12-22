---
title: Tool
defines: tool
fields:
  kind: { kind: choice, label: Kind of tool, options: [userscript, extension, overlay, bot, website, app], required: true }
  status: { kind: choice, options: { active: green, unmaintained: amber, abandoned: red } }
  flagged by wplace: { kind: choice, label: Flagged by Wplace, options: { no: green, yes: red, unknown: neutral }, hint: "Whether the game's bot checks react to it. Pick unknown if you have no proof" }
  developers: { kind: links, to: [painter, community] }
  platforms: { kind: text, label: Works on, hint: "The browsers or systems it runs on" }
  url: { kind: url, label: Link, section: Get it }
  source code: { kind: url, section: Get it }
  licence: { kind: text, section: Get it }
  version: { kind: text, label: Latest version, section: Get it }
  released: { kind: date, label: First released, section: Get it }
---

Use this type for a script, extension, overlay, bot, site or app made for Wplace.
