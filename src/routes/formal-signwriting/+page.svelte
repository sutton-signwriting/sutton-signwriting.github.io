<script lang="ts">
  import { marked } from 'marked';
  import guide from './guide.md?raw';
</script>

<svelte:head><title>Formal SignWriting | Sutton SignWriting</title></svelte:head>
<article>{@html marked.parse(guide)}</article>
