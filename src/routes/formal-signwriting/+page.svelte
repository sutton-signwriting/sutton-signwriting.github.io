<script lang="ts">
  let { data } = $props();
</script>

<svelte:head><title>Formal SignWriting | Sutton SignWriting</title></svelte:head>
<article>{@html data.html}</article>
