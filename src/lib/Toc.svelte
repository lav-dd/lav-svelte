<script lang="ts" module>
  export type TocItem = {
    label: string;
    /** 見出しへのリンク。#id の形で書く */
    href: string;
    children?: TocItem[];
  };
</script>

<script lang="ts">
  import type { HTMLAttributes } from "svelte/elements";

  type Props = Omit<HTMLAttributes<HTMLElement>, "title" | "children" | "onchange"> & {
    items: TocItem[];
    heading?: string;
    /** 左の枠線 */
    border?: "dotted" | "solid";
  };

  let { items, heading = "このページの内容", border, class: className, ...rest }: Props = $props();

  const id = $props.id();

  // 項目が変わったら、読んでいる見出しの印を置き直す。toc-motion.js は scroll で測り直す
  function mark(nav: HTMLElement) {
    const script = import("lav-css/components/toc-motion.js");
    $effect(() => {
      $state.snapshot(items);
      script.then(() => nav.dispatchEvent(new Event("scroll")));
    });
  }
</script>

{#snippet list(items: TocItem[])}
  <ul class="dads-list" data-spacing="8">
    {#each items as item (item.href)}
      <li>
        <a class="dads-link" href={item.href}>{item.label}</a>
        {#if item.children?.length}{@render list(item.children)}{/if}
      </li>
    {/each}
  </ul>
{/snippet}

<nav
  {...rest}
  class={["dads-toc", className]}
  data-border={border}
  aria-labelledby="{id}-heading"
  {@attach mark}
>
  <h2 id="{id}-heading" class="dads-toc__heading">{heading}</h2>
  {@render list(items)}
</nav>
