<script lang="ts">
  import { marked } from 'marked';
  import packages from './packages.md?raw';
</script>

<svelte:head><title>Packages | Sutton SignWriting</title></svelte:head>
<article>{@html marked.parse(packages)}</article>
