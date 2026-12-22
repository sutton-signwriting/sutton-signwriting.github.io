<script lang="ts">
  import { onMount } from 'svelte';

  let { text, label }: { text: string; label: string } = $props();
  let code: HTMLElement;
  let ready = $state(false);
  let status = $state('');
  onMount(() => { ready = true; });

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      status = 'Copied.';
    } catch {
      window.getSelection()?.selectAllChildren(code);
      status = 'Copy failed. Copy the selected text manually.';
    }
  }
</script>

<pre><code bind:this={code}>{text}</code></pre>
{#if ready}
  <button class="inspect" onclick={copy}>Copy {label}</button>
  <span role="status">{status}</span>
{/if}

<style>
  button { border: none; cursor: pointer; margin-right: .5rem; }
</style>
