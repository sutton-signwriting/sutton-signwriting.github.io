<script lang="ts">
  import { marked } from 'marked';
  import { sign } from '../lib/sign';
  import intro from './intro.md?raw';
  import actions from './actions.md?raw';
</script>

<svelte:head><title>Sutton SignWriting | Technology and Software</title></svelte:head>

<section class="example">
  <figure>
    <img src="/sign.svg" alt="SIGN in American Sign Language, two hands above circular movement arrows">
    <figcaption>ASL · SIGN</figcaption>
  </figure>
  <div>
    <h1>From sign to text</h1>
    {@html marked.parse(intro)}
    <h2>Formal SignWriting in ASCII (FSW)</h2>
    <pre><code>{sign}</code></pre>
    <a class="inspect" href="https://steveslevinski.me/analyzer/#fsw/{sign}">Inspect this sign <span aria-hidden="true">↗</span></a>
  </div>
</section>
<div class="actions">{@html marked.parse(actions)}</div>
