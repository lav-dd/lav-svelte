<script lang="ts">
  import { onMount } from "svelte";
  import type { HTMLTableAttributes } from "svelte/elements";
  import { prepareCustomElements } from "./internal/custom-elements.js";

  interface Props extends HTMLTableAttributes {
    /** denseは行を詰める */
    size?: "dense";
    width?: "full";
    /** セルの罫線。trueは四方。"top bottom" のように並べられる */
    cellBorder?: true | string;
    rowStripe?: boolean;
    rowHoverHighlight?: boolean;
    /** チェックした行に色を付ける */
    selectable?: boolean;
    caption?: string;
  }

  let {
    size,
    width,
    cellBorder,
    rowStripe = false,
    rowHoverHighlight = false,
    selectable = false,
    caption,
    class: className,
    children,
    ...rest
  }: Props = $props();

  prepareCustomElements();

  // はみ出したときに、横へ続くことを影で示す
  onMount(() => {
    import("lav-css/components/scroll-shadow.js");
  });
</script>

<dads-scroll-shadow style="--scroll-shadow-padding: 0px">
  <svelte:element
    this={caption ? "figure" : "div"}
    class={["dads-table", className]}
    style="flex-grow: 1"
    data-size={size}
    data-row-stripe={rowStripe ? "" : undefined}
    data-row-hover-highlight={rowHoverHighlight ? "" : undefined}
    data-selectable={selectable ? "" : undefined}
  >
    {#if caption}
      <figcaption class="dads-table__caption">{caption}</figcaption>
    {/if}
    <table
      {...rest}
      class="dads-table__table"
      data-width={width}
      data-cell-border={cellBorder === true ? "" : cellBorder}
    >
      {@render children?.()}
    </table>
  </svelte:element>
</dads-scroll-shadow>
