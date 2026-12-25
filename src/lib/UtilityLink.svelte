<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLAnchorAttributes } from "svelte/elements";
  import NewTabIcon from "./NewTabIcon.svelte";

  interface Props extends HTMLAnchorAttributes {
    href: string;
    /** 文字の前のアイコン。svgに dads-utility-link__lead-icon を付ける */
    icon?: Snippet;
  }

  let { target, icon, class: className, children, ...rest }: Props = $props();
</script>

<a {...rest} class={["dads-utility-link", className]} {target}>
  {@render icon?.()}
  <span class="dads-utility-link__label">{@render children?.()}</span>
  {#if target === "_blank"}
    <NewTabIcon class="dads-utility-link__tail-icon" />
  {/if}
</a>
