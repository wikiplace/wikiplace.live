<!-- An artwork being painted, played by Wplace Museum once the reader gets near it. -->
<script lang="ts">
  import { canPlay, museumPage, playerPage, type Timelapse } from "./timelapse.ts";

  let { timelapse, title }: { timelapse: Timelapse; title: string } = $props();

  let player = $state<string>();
  let failed = $state(false);

  function loadWhenNear(frame: HTMLElement) {
    const observer = new IntersectionObserver(
      async ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        if (await canPlay(timelapse)) player = playerPage(timelapse, frame.clientWidth, frame.clientHeight);
        else failed = true;
      },
      { rootMargin: "300px" },
    );
    observer.observe(frame);
    return () => observer.disconnect();
  }
</script>

<div class="timelapse">
  <div class="frame" {@attach loadWhenNear}>
    {#if player}<iframe src={player} title="Timelapse of {title}" allow="fullscreen"></iframe>
    {:else if failed}<p>Wplace Museum can't be reached right now.</p>{/if}
  </div>
  <a href={museumPage(timelapse)} rel="noopener">Timelapse on Wplace Museum</a>
</div>

<style>
  .timelapse {
    margin-block-start: var(--sv-space-2);
  }

  /* The infobox keeps values in a column narrower than the museum's player can be. */
  :global(dd:has(> .timelapse)) {
    grid-column: 1 / -1;
  }

  /* The size is set before anything loads, so nothing moves when the player arrives. */
  .frame {
    display: grid;
    place-items: center;
    aspect-ratio: 1;
    inline-size: 100%;
    max-block-size: 24rem;
    margin-block-end: var(--sv-space-1);
    border-radius: var(--sv-radius-s);
    background: var(--sv-sunken);
    color: var(--sv-muted);
    text-align: center;
    overflow: hidden;
  }

  iframe {
    inline-size: 100%;
    block-size: 100%;
    border: 0;
  }

  p {
    margin: 0;
    padding: var(--sv-space-3);
  }

  @media (scripting: none) {
    .frame {
      display: none;
    }
  }
</style>
