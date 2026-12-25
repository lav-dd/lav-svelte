<script lang="ts">
  import type { HTMLDetailsAttributes } from "svelte/elements";
  import BackLinkIcon from "./BackLinkIcon.svelte";

  interface Props extends HTMLDetailsAttributes {
    heading: string;
    headingLevel?: 2 | 3 | 4 | 5 | 6;
    open?: boolean;
    /** 中身の最後に「先頭に戻る」リンクを付ける */
    backLink?: boolean;
  }

  let {
    heading,
    headingLevel = 3,
    open = $bindable(false),
    backLink = false,
    class: className,
    children,
    ...rest
  }: Props = $props();

  const id = $props.id();
</script>

<details {...rest} class={["dads-accordion", className]} bind:open>
  <summary id="{id}-summary" class="dads-accordion__summary">
    <span class="dads-accordion__icon">
      <svg class="dads-accordion__icon-svg" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M3.3 7.3L12 16L20.7 7.3" fill="none" stroke="currentcolor" stroke-width="2" />
      </svg>
    </span>
    <svelte:element this={`h${headingLevel}`}>{heading}</svelte:element>
  </summary>
  <div class="dads-accordion__content">
    {#if backLink}
      <div style="margin-bottom: 1lh">{@render children?.()}</div>
      <a class="dads-accordion__back-link" href="#{id}-summary">
        <BackLinkIcon class="dads-accordion__back-link-icon" />
        「{heading}」の先頭に戻る
      </a>
    {:else}
      {@render children?.()}
    {/if}
  </div>
</details>
