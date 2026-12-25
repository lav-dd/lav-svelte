<script lang="ts">
  import type { HTMLAttributes } from "svelte/elements";

  interface Props extends HTMLAttributes<HTMLElement> {
    /** 上の階層から順に並べる。最後が今のページになる */
    items: { label: string; href?: string }[];
    /** 先頭にホームのアイコンを付ける */
    home?: boolean;
    label?: string;
    /** labelを画面にも出す */
    showLabel?: boolean;
  }

  let {
    items,
    home = false,
    label = "現在位置",
    showLabel = false,
    class: className,
    ...rest
  }: Props = $props();

  const id = $props.id();
</script>

<nav {...rest} class={["dads-breadcrumb", className]} aria-labelledby="{id}-label">
  <span id="{id}-label" class={showLabel ? "dads-breadcrumb__label" : "dads-u-visually-hidden"}>{label}</span>
  <p class="dads-breadcrumb__list">
    {#each items as item, i (i)}
      {#if i === items.length - 1}
        <span class="dads-breadcrumb__item" aria-current="page">{item.label}</span>
      {:else}
        <span class="dads-breadcrumb__item">
          <a class="dads-breadcrumb__link" href={item.href}>
            {#if home && i === 0}
              <svg class="dads-breadcrumb__link-icon" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3 13L3 6L8 2L13 6V13H9V9H7V13H3Z" fill="currentcolor" />
              </svg>
            {/if}
            {item.label}
          </a>
          <span class="dads-breadcrumb__separator">
            <svg class="dads-breadcrumb__separator-icon" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
              <path d="M4.5 11L4 10.5L8 6.5L4 2.5L4.5 2L9 6.5L4.5 11Z" fill="currentcolor" />
            </svg>
          </span>
        </span>
      {/if}
    {/each}
  </p>
</nav>
