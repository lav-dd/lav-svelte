<script lang="ts">
  import { Toc } from "#lib";

  const sections = ["order", "shipping", "return"];
  const labels = ["注文について", "配送について", "返品について"];
</script>

<div class="page">
  <Toc
    border="solid"
    style="position: sticky; top: 1rem"
    items={sections.map((id, i) => ({ label: labels[i], href: `#${id}` }))}
  />
  <div>
    {#each sections as id, i (id)}
      <section>
        <h2 {id}>{labels[i]}</h2>
        <p>くわしい内容が入ります。</p>
      </section>
    {/each}
  </div>
</div>

<style>
  .page {
    display: flex;
    align-items: start;
    gap: 3rem;
  }

  section {
    height: 90vh;
  }
</style>
