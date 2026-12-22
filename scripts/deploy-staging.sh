#!/usr/bin/env bash
# Builds the wiki and deploys it to staging.wikiplace.live, kept out of search engines:
# the same articles are live on wikiplace.live.
set -euo pipefail
cd "$(dirname "$0")/.."
config=.svartz/vaults/wiki/wrangler.json
npm run build
assets="$(dirname "$config")/$(node -p "JSON.parse(require('fs').readFileSync('$config')).assets.directory")"
printf '\n/*\n  X-Robots-Tag: noindex\n' >> "$assets/_headers"
npx wrangler deploy --config "$config"
