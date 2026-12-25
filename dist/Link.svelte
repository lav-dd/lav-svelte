<script lang="ts">
  import type { HTMLAnchorAttributes } from "svelte/elements";
  import NewTabIcon from "./NewTabIcon.svelte";

  interface Props extends HTMLAnchorAttributes {
    href: string;
  }

  let { target, class: className, children, ...rest }: Props = $props();
</script>

<a {...rest} class={["dads-link", className]} {target}
  >{@render children?.()}{#if target === "_blank"}<NewTabIcon class="dads-link__icon" />{/if}</a
>
