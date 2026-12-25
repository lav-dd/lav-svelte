<script lang="ts">
  import { ChipLabel } from "#lib";

  const colors = [
    "gray",
    "blue",
    "light-blue",
    "cyan",
    "green",
    "lime",
    "yellow",
    "orange",
    "red",
    "magenta",
    "purple",
  ] as const;
</script>

{#each ["text", "outlined", "filled-1", "filled-2"] as const as appearance (appearance)}
  <div style="display: flex; flex-wrap: wrap; gap: 0.5rem">
    {#each colors as color (color)}
      <ChipLabel {appearance} {color}>{color}</ChipLabel>
    {/each}
  </div>
{/each}
<ChipLabel title="今の状態">公開中</ChipLabel>
