<script lang="ts">
  import type { HTMLAttributes } from "svelte/elements";

  interface Props extends HTMLAttributes<HTMLDivElement> {
    appearance?: "border-rounded" | "border-solid" | "fill-rounded" | "fill-solid";
    /** light-blueは、lavでは紫になる */
    color?: "gray" | "light-blue";
    heading?: string;
    /** 書かなければ、headingは見出しではなくただの文字になる */
    headingLevel?: 2 | 3 | 4 | 5 | 6;
  }

  let {
    appearance = "fill-solid",
    color = "light-blue",
    heading,
    headingLevel,
    class: className,
    children,
    ...rest
  }: Props = $props();
</script>

<div role="note" {...rest} class={["dads-notice-block", className]} data-style={appearance} data-color={color}>
  {#if heading}
    <svelte:element this={headingLevel ? `h${headingLevel}` : "div"} class="dads-notice-block__header">
      {heading}
    </svelte:element>
  {/if}
  <div class="dads-notice-block__body">
    {@render children?.()}
  </div>
</div>
