<script lang="ts">
  import type { HTMLAttributes } from "svelte/elements";

  interface Props extends HTMLAttributes<HTMLSpanElement> {
    appearance?: "text" | "outlined" | "filled-1" | "filled-2";
    color?:
      | "gray"
      | "blue"
      | "light-blue"
      | "cyan"
      | "green"
      | "lime"
      | "yellow"
      | "orange"
      | "red"
      | "magenta"
      | "purple";
  }

  let {
    appearance = "filled-1",
    color = "purple",
    class: className,
    children,
    ...rest
  }: Props = $props();
</script>

<span {...rest} class={["dads-chip-label", className]} data-style={appearance} data-color={color}>
  {@render children?.()}
</span>
