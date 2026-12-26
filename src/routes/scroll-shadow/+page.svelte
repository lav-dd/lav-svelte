<script lang="ts">
  import { ScrollShadow } from "#lib";

  const months = Array.from({ length: 12 }, (_, i) => `${i + 1}月`);
</script>

<ScrollShadow>
  <ul>
    {#each months as month (month)}
      <li>{month}</li>
    {/each}
  </ul>
</ScrollShadow>

<style>
  ul {
    display: flex;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  li {
    flex-shrink: 0;
    box-sizing: border-box;
    border: 1px solid var(--lav-color-border);
    background: var(--lav-color-surface);
    padding: 2.5rem 1rem;
    width: 8rem;
    text-align: center;
  }
</style>
