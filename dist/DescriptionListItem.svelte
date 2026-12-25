<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";

  interface Props extends HTMLAttributes<HTMLDivElement> {
    term: string;
    /** 項目名の前に置く番号かアイコン */
    marker?: string | Snippet;
  }

  let { term, marker, class: className, children, ...rest }: Props = $props();
</script>

<div {...rest} class={["dads-description-list__item", className]}>
  <dt>
    {#if marker}<span>{#if typeof marker === "string"}{marker}{:else}{@render marker()}{/if}</span>{/if}{term}
  </dt>
  <dd>{@render children?.()}</dd>
</div>
