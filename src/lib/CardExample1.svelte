<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLAnchorAttributes } from "svelte/elements";

  interface Props extends HTMLAnchorAttributes {
    href: string;
    heading: string;
    headingLevel?: 2 | 3 | 4;
    /** 絵の代わりに置くsvg */
    icon?: Snippet;
  }

  let { heading, headingLevel = 2, icon, class: className, children, ...rest }: Props = $props();
</script>

<!-- 全体がリンクのカード -->
<a {...rest} class={["dads-card-example-1", className]}>
  {#if icon}
    <div class="dads-card-example-1__image">{@render icon()}</div>
  {/if}
  <div class="dads-card-example-1__main">
    <svelte:element this={`h${headingLevel}`}>{heading}</svelte:element>
    <p>{@render children?.()}</p>
  </div>
</a>
