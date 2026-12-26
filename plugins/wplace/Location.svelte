<!-- A place on Wplace's map: its coordinates, which open the game there, and on an artwork its timelapse. -->
<script lang="ts">
  import type { FieldKindProps } from "@svartz/theme-wiki/page-types";
  import kind, { type LocationSettings, type WplaceLocation } from "./location.ts";
  import Timelapse from "./Timelapse.svelte";
  import { museumPage, timelapseOf } from "./timelapse.ts";

  let { value, settings, title, fields }: FieldKindProps<WplaceLocation, LocationSettings> = $props();

  const timelapse = $derived(settings.timelapse ? timelapseOf(value, fields) : undefined);
</script>

<a href={value.href} rel="noopener">{kind.text!(value)}</a>
{#if timelapse}
  <!-- Another page's timelapse starts over: moving between pages keeps this component. -->
  {#key museumPage(timelapse)}<Timelapse {timelapse} {title} />{/key}
{/if}
