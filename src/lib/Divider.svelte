<script lang="ts">
  import type { HTMLAttributes } from "svelte/elements";

  interface Props extends HTMLAttributes<HTMLElement> {
    color?: "solid-gray-420" | "solid-gray-536" | "black";
    appearance?: "solid" | "dashed";
    width?: 1 | 2 | 3 | 4;
    /** 話題の区切りではない、飾りの線にする */
    decorative?: boolean;
  }

  let {
    color = "solid-gray-420",
    appearance = "solid",
    width = 1,
    decorative = false,
    class: className,
    ...rest
  }: Props = $props();
</script>

<svelte:element
  this={decorative ? "div" : "hr"}
  {...rest}
  class={["dads-divider", className]}
  data-color={color}
  data-style={appearance}
  data-width={width}
></svelte:element>
