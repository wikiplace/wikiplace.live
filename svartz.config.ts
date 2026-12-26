import { readFileSync } from "node:fs";
import { defineConfig } from "@svartz/config";
import { wplace } from "./plugins/wplace/index.ts";

/** wikiplace.live itself stays on Miraheze until the move, so this config only names staging. */
const STAGING = "staging.wikiplace.live";

/** Svartz has no folder for loose public files, so the 2 KB logo travels inside the page. */
const logo = readFileSync("brand/wikiplace-transparent-128.png", "base64");

export default defineConfig({
  version: "1.0.0",
  vaults: [
    {
      id: "wiki",
      path: "vault",
      theme: {
        base: "@svartz/theme-wiki",
        routes: { tags: "categories" },
        logo: { src: `data:image/png;base64,${logo}`, alt: "" },
      },
      plugins: [wplace()],
      target: {
        type: "cloudflare-workers",
        name: "wikiplace-staging",
        routes: [{ pattern: STAGING, custom_domain: true }],
      },
      site: {
        title: "Wikiplace",
        description: "The community wiki for Wplace: its artworks, alliances, places and events.",
        url: `https://${STAGING}`,
        favicon: "brand/wikiplace-512.png",
      },
    },
  ],
});
