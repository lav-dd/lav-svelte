<script lang="ts">
  import type { HTMLDetailsAttributes } from "svelte/elements";
  import BackLinkIcon from "./BackLinkIcon.svelte";

  interface Props extends HTMLDetailsAttributes {
    /** 押すと開閉する行の文字 */
    summary: string;
    open?: boolean;
    /** 中身の最後に「先頭に戻る」リンクを付ける */
    backLink?: boolean;
  }

  let {
    summary,
    open = $bindable(false),
    backLink = false,
    class: className,
    children,
    ...rest
  }: Props = $props();

  const id = $props.id();
</script>

<details {...rest} class={["dads-disclosure", className]} bind:open>
  <summary id="{id}-summary" class="dads-disclosure__summary">
    <svg class="dads-disclosure__icon" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="11" fill="currentcolor" />
      <circle class="dads-disclosure__icon-circle" cx="12" cy="12" r="8" fill="currentcolor" />
      <path class="dads-disclosure__icon-triangle" d="M17 10H7L12 15L17 10Z" fill="Canvas" />
    </svg>
    {summary}
  </summary>
  <div class="dads-disclosure__content">
    {#if backLink}
      <div style="margin-bottom: 1lh">{@render children?.()}</div>
      <a class="dads-disclosure__back-link" href="#{id}-summary">
        <BackLinkIcon class="dads-disclosure__back-link-icon" />
        「{summary}」の先頭に戻る
      </a>
    {:else}
      {@render children?.()}
    {/if}
  </div>
</details>
