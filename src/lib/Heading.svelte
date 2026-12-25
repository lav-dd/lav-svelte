<script lang="ts">
  import type { HTMLAttributes } from "svelte/elements";

  interface Props extends HTMLAttributes<HTMLElement> {
    headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
    size?: 64 | 57 | 45 | 36 | 32 | 28 | 24 | 20 | 18 | 16;
    /** 左に印を付ける */
    chip?: boolean;
    /** 下線の太さ（px） */
    rule?: 8 | 6 | 4 | 2;
    /** 見出しの上に置く小さい文字 */
    shoulder?: string;
  }

  let {
    headingLevel = 2,
    size = 36,
    chip = false,
    rule,
    shoulder,
    class: className,
    children,
    ...rest
  }: Props = $props();
</script>

<svelte:element
  this={shoulder ? "hgroup" : "div"}
  {...rest}
  class={["dads-heading", className]}
  data-size={size}
  data-chip={chip ? "" : undefined}
  data-rule={rule}
>
  {#if shoulder}
    <p class="dads-heading__shoulder">{shoulder}</p>
  {/if}
  <svelte:element this={`h${headingLevel}`} class="dads-heading__heading">
    {@render children?.()}
  </svelte:element>
</svelte:element>
