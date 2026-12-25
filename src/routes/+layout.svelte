<script lang="ts">
  import "#lib/fonts.css";
  import "#lib/lav.css";

  let { children } = $props();

  // 見本のページは、フォルダを足すだけで目次に出る
  const pages = Object.keys(import.meta.glob("./*/+page.svelte")).map((path) => path.split("/")[1]);
</script>

<nav aria-label="見本">
  {#each pages as page (page)}
    <a class="dads-link" href="/{page}">{page}</a>
  {/each}
</nav>
<main>
  {@render children()}
</main>

<style>
  :global(body) {
    margin: 0;
    background: var(--lav-color-bg);
    color: var(--lav-color-text);
    font-family: var(--font-family-sans);
  }

  nav {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem 1rem;
    padding: 1rem 1.5rem;
  }

  main {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    justify-items: start;
    gap: 1.5rem;
    padding: 1rem 1.5rem 4rem;
  }

  main > :global(*) {
    max-width: 100%;
  }
</style>
