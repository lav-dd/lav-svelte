<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";

  interface Props extends HTMLAttributes<HTMLDivElement> {
    heading: string;
    headingLevel?: 2 | 3 | 4;
    /** 右上に置くボタン */
    menu?: Snippet;
    /** 下に並べるボタン。1つずつ li で囲む */
    actions?: Snippet;
  }

  let {
    heading,
    headingLevel = 2,
    menu,
    actions,
    class: className,
    children,
    ...rest
  }: Props = $props();
</script>

<!-- メニューとボタンのあるカード -->
<div {...rest} class={["dads-card-example-4", className]}>
  <svelte:element this={`h${headingLevel}`} class="dads-card-example-4__heading">{heading}</svelte:element>
  {#if menu}
    <div class="dads-card-example-4__function">{@render menu()}</div>
  {/if}
  <div class="dads-card-example-4__contents">{@render children?.()}</div>
  {#if actions}
    <ul class="dads-card-example-4__actions">{@render actions()}</ul>
  {/if}
</div>
