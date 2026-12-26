import { definePlugin } from "@svartz/core";

/** Places on Wplace's map: the `wplace-location` field kind, which can play the place's timelapse from Wplace Museum. */
export const wplace = definePlugin(() => ({
  id: "wplace",
  fieldKinds: [
    {
      kind: new URL("./location.ts", import.meta.url).href,
      component: new URL("./Location.svelte", import.meta.url).href,
    },
  ],
}));
