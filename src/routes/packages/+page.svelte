<script lang="ts">
  import Sample from '../../lib/Sample.svelte';
  import { groups, tasks, environments, resources } from './catalog';

  let { data } = $props();
</script>

<svelte:head><title>Packages | Sutton SignWriting</title></svelte:head>
<article>
  {@html data.intro}
  <!-- svelte-ignore a11y_no_noninteractive_tabindex (keyboard scrolling on narrow screens) -->
  <div role="region" aria-label="Package comparison" tabindex="0">
    <table>
      <caption>Choose a package by task and environment</caption>
      <thead>
        <tr>
          <th scope="col">Task</th>
          {#each environments as environment}
            <th scope="col">{environment}</th>
          {/each}
        </tr>
      </thead>
      <tbody>
        {#each tasks as { task, choices }}
          <tr>
            <th scope="row">{task}</th>
            {#each environments as environment}
              {const name = $derived(choices[environment])}
              <td>{#if name}<a href="#{name.toLowerCase()}">{name}</a>{:else}—{/if}</td>
            {/each}
          </tr>
        {/each}
      </tbody>
    </table>
  </div>

  {#each groups as group}
    <h2>{group.language}</h2>
    {#each group.packages as name}
      {const id = $derived(name.toLowerCase())}
      {const demo = $derived(data.examples[name])}
      <section {id}>
        <h3><a href="#{id}">{name}</a></h3>
        {#if name === 'core'}
          {@html data.core}
          <Sample label="command" text="npm install @sutton-signwriting/core" />
          {@html data.run}
          <Sample label="example" text={data.example} />
          <p>Tested with @sutton-signwriting/core 2.0.1.</p>
        {:else if demo}
          {const distribution = $derived(demo.python ?? '@sutton-signwriting/' + name)}
          {@html demo.advice}
          <Sample label="{name} command" text={demo.python
            ? `python -m pip install ${distribution} typing-extensions`
            : `npm install ${distribution}`} />
          <Sample label="{name} example" text={demo.example} />
          <p>Tested with {distribution} {demo.version}.</p>
        {/if}
        <div class="links">
          <a href="https://www.sutton-signwriting.io/{id}/">{name} documentation</a>
          {#each resources[name] ?? [] as resource}
            <a href={resource.href}>{resource.label}</a>
          {/each}
        </div>
      </section>
    {/each}
  {/each}

  {@html data.compatibility}
</article>

<style>
  .links { display: flex; flex-wrap: wrap; gap: .5rem 1rem; }
  article { max-width: 48rem; }
  [role=region] { container-type: inline-size; overflow-x: auto; scroll-padding-inline: 8.5rem .5rem; }
  table { margin: 0; font-size: .94rem; }
  caption { position: sticky; left: 0; width: 100cqi; }
  th { width: auto; }
  td { white-space: nowrap; }
  tr > :first-child { position: sticky; left: 0; min-width: 7rem; background: #fff; }
  thead tr > :first-child { background: #f3f6f6; }
  section { border-top: 1px solid var(--rule); padding-block: 1rem; scroll-margin-top: 1rem; }
  h3 { margin: 0 0 .4rem; }
  section:target { border-color: var(--teal); }
</style>
