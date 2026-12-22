---
title: Tool
defines: tool
fields:
  kind: { kind: choice, label: Kind of tool, options: [userscript, extension, overlay, bot, website, app], required: true }
  status: { kind: choice, options: { active: green, unmaintained: amber, abandoned: red } }
  flagged by wplace: { kind: choice, label: Flagged by Wplace, options: { no: green, yes: red, unknown: neutral } }
  developers: { kind: links, to: [painter, community] }
  platforms: { kind: text, label: Works on }
  url: { kind: url, label: Link, section: Get it }
  source code: { kind: url, section: Get it }
  licence: { kind: text, section: Get it }
  version: { kind: text, label: Latest version, section: Get it }
  released: { kind: date, label: First released, section: Get it }
---

Use this type for a script, extension, overlay, bot, site or app made for Wplace.

- **Flagged by Wplace** says whether the game's bot checks react to the tool. Pick **unknown** if you haven't seen proof.
- **Works on** is the browsers or systems it runs on.
