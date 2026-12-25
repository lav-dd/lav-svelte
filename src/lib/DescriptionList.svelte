<script lang="ts">
  import type { HTMLAttributes } from "svelte/elements";

  interface Props extends HTMLAttributes<HTMLDListElement> {
    /** customのときは、DescriptionListItemのmarkerに番号などを渡す */
    marker?: "bullet" | "custom";
  }

  let { marker, class: className, children, ...rest }: Props = $props();
</script>

<dl {...rest} class={["dads-description-list", className]} data-marker={marker}>
  {@render children?.()}
</dl>
