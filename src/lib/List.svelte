<script lang="ts">
  import type { HTMLAttributes } from "svelte/elements";

  interface Props extends HTMLAttributes<HTMLUListElement> {
    /** 番号を付ける。番号は、各項目の最初の span に書く */
    marker?: "number";
    /** 項目の間隔（px） */
    spacing?: 4 | 8 | 12;
  }

  let { marker, spacing, class: className, children, ...rest }: Props = $props();
</script>

<ul {...rest} class={["dads-list", className]} data-marker={marker} data-spacing={spacing}>
  {@render children?.()}
</ul>
