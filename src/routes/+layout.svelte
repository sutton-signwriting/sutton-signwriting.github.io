<script lang="ts">
  import { page } from '$app/state';
  import './site.css';

  let { children } = $props();
</script>

<svelte:head>
  <link rel="canonical" href={`https://www.sutton-signwriting.io${page.url.pathname}`} />
</svelte:head>

<a class="skip" href="#main">Skip to main content</a>
<header>
  <div class="wrap">
    <a class="identity" href="/">
      <img src="/sign.svg" alt="" width="38" height="58">
      <span>Sutton SignWriting<small>Technology and Software</small></span>
    </a>
    <nav aria-label="Main">
      <a href="/" aria-current={page.url.pathname === '/' ? 'page' : undefined}>Home</a>
      <a href="/formal-signwriting/" aria-current={page.url.pathname === '/formal-signwriting/' ? 'page' : undefined}>Formal SignWriting</a>
      <a href="/fonts/" aria-current={page.url.pathname === '/fonts/' ? 'page' : undefined}>Fonts</a>
      <a href="/packages/" aria-current={page.url.pathname === '/packages/' ? 'page' : undefined}>Packages</a>
      <a href="/tools/" aria-current={page.url.pathname === '/tools/' ? 'page' : undefined}>Tools</a>
      <a href="https://github.com/sutton-signwriting">GitHub <span aria-hidden="true">↗</span></a>
    </nav>
  </div>
</header>
<main class="wrap" id="main" tabindex="-1">
  {@render children()}
</main>
<footer>
  <div class="wrap">
    <a href="/credits/" aria-current={page.url.pathname === '/credits/' ? 'page' : undefined}>Credits and Support</a>
    <a href="https://www.signwriting.org/">SignWriting.org</a>
    <a href="https://office.signwriting.org/" title="Coordination, correspondence and partnerships">Sutton SignWriting Office</a>
    <a href="https://steveslevinski.me/">Steve Slevinski</a>
    <a href="https://signbank.org/sp20/">SignPuddle</a>
  </div>
</footer>
