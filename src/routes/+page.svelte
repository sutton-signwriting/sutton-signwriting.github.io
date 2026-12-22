<script lang="ts">
  import { onMount } from 'svelte';
  import { signMaker } from '../lib/signmaker';

  let { data } = $props();
  let ready = $state(false);
  let unicode = $state(false);
  let encoding = $derived(unicode ? 'SWU' : 'FSW');
  let spelling = $derived(unicode ? data.swu : data.sign);
  let status = $state('');
  let pending = $state(false);
  let sample: HTMLElement;

  function select(useUnicode: boolean) {
    unicode = useUnicode;
    status = '';
  }

  async function copy() {
    if (pending) return;
    const requested = encoding;
    pending = true;
    status = '';
    try {
      await navigator.clipboard.writeText(spelling);
      status = `Copied ${requested}.`;
    } catch {
      status = `Copy failed for ${requested}.`;
      if (requested === encoding) {
        window.getSelection()?.selectAllChildren(sample);
        status += ' Copy the selected text manually.';
      }
    } finally {
      pending = false;
    }
  }

  onMount(() => { ready = true; });
</script>

<svelte:head><title>Sutton SignWriting | Technology and Software</title></svelte:head>

<section class="example">
  <figure>
    <img src="/sign.svg" alt="SIGN in American Sign Language, two hands above circular movement arrows">
    <figcaption>ASL · SIGN</figcaption>
  </figure>
  <div>
    <h1>From sign to text</h1>
    {@html data.intro}
    <div class="encoding">
      <h2>{unicode ? 'SignWriting in Unicode (SWU)' : 'Formal SignWriting in ASCII (FSW)'}</h2>
      {#if ready}
        <div role="group" aria-label="Encoding">
          <button aria-pressed={!unicode} onclick={() => select(false)}>FSW</button>
          <button aria-pressed={unicode} onclick={() => select(true)}>SWU</button>
        </div>
      {/if}
    </div>
    <pre><code bind:this={sample} class={{ unicode }}>{spelling}</code></pre>
    <div class="controls">
      {#if ready}
        <button onclick={copy} aria-disabled={pending}>Copy {encoding}</button>
      {/if}
      <a class="inspect" href="https://steveslevinski.me/analyzer/#{encoding.toLowerCase()}/{encodeURIComponent(spelling)}">Inspect this sign <span aria-hidden="true">↗</span></a>
      <a class="inspect" href="{signMaker.editor}index.html#?fsw={data.sign}">Edit this sign <span aria-hidden="true">↗</span></a>
    </div>
    <div role="status">{status}</div>
  </div>
</section>
<div class="actions">{@html data.actions}</div>

<style>
  pre { min-height: 3.2rem; }
  @media (max-width: 44rem) { pre { min-height: 4.8rem; } }
  .controls { display: flex; flex-wrap: wrap; gap: .75rem; }
  [role=status] { min-height: 1.6em; margin-top: .5rem; }
  .encoding {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: .75rem;
    margin: 1.6rem 0 .75rem;
  }
  button {
    font: 600 .9rem/1.5 system-ui, sans-serif;
    color: var(--teal);
    background: white;
    border: 1px solid var(--teal);
    border-radius: .35rem;
    padding: .45rem .75rem;
    cursor: pointer;
  }
  button[aria-pressed=true] { color: white; background: var(--teal); }
</style>
