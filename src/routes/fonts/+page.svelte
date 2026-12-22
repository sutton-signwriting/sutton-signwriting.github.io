<script lang="ts">
  import Sample from '../../lib/Sample.svelte';
  let { data } = $props();
</script>

<svelte:head><title>Fonts | Sutton SignWriting</title></svelte:head>
<article>
  {@html data.install}
  <ul>
    {#each data.fonts as font}
      <li><a href={font.url}>Download {font.name}</a> ({font.size})</li>
    {/each}
  </ul>
  {@html data.setup}
  {@html data.render}
  <div class="layers">
    <figure>
      <img src={data.line} alt="Line drawing of the two hands and movement arrows">
      <figcaption>Line</figcaption>
    </figure>
    <figure>
      <img src={data.fill} alt="Fill showing white areas inside the hands and one arrow">
      <figcaption>Fill</figcaption>
    </figure>
    <figure>
      <img src="/sign.svg" alt="Combined layers of ASL SIGN with white interiors under dark strokes">
      <figcaption>Combined</figcaption>
    </figure>
  </div>
  <figure>
    <span class="unicode" role="img" aria-label="OneD spelling of SIGN with symbols and coordinates in sequence">{data.swu}</span>
    <figcaption>OneD</figcaption>
  </figure>
  {@html data.position}
  {@html data.web}
  <Sample label="CSS" text={data.css} />
</article>

<style>
  article { overflow-wrap: anywhere; }
  .layers { display: grid; grid-template-columns: repeat(3, 1fr); gap: .4rem; margin-bottom: .4rem; }
  .layers figure { background: #68938f; padding: 1rem .2rem; }
  .layers figcaption { color: #061719; letter-spacing: .02em; }
  .layers img { height: clamp(5rem, 20vw, 9rem); }
  .unicode { min-width: 0; }
  @media (max-width: 22rem) {
    .layers { grid-template-columns: 1fr; }
  }
</style>
