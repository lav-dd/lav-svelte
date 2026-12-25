<script lang="ts">
  import { Button } from "#lib";

  let count = $state(0);
</script>

{#each ["solid-fill", "outline", "text"] as const as variant (variant)}
  <div class="row">
    {#each ["lg", "md", "sm", "xs"] as const as size (size)}
      <Button {variant} {size}>保存する</Button>
    {/each}
    <Button {variant} disabled>保存する</Button>
  </div>
{/each}

<div class="row">
  <Button onclick={() => count++}>増やす</Button>
  <output>{count}</output>
</div>

<div class="row">
  <Button href="/" variant="outline" class="my-link">一覧へ</Button>
  <Button href="/" variant="outline" disabled>無効のリンク</Button>
</div>

<style>
  .row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.75rem;
  }
</style>
