<script lang="ts">
  import type { HTMLAttributes } from "svelte/elements";
  import NewTabIcon from "./NewTabIcon.svelte";

  interface Props extends HTMLAttributes<HTMLElement> {
    heading: string;
    headingLevel?: 2 | 3 | 4 | 5 | 6;
    /** 更新日時として見せる文字 */
    timestamp?: string;
    /** 更新日時の機械用の形。2026-12-24T06:00:00+09:00 など */
    datetime?: string;
    /** 詳しいページへのリンク */
    link?: { href: string; label: string; target?: "_blank" };
  }

  let {
    heading,
    headingLevel = 2,
    timestamp,
    datetime,
    link,
    class: className,
    children,
    ...rest
  }: Props = $props();
</script>

<article {...rest} class={["dads-emergency-banner", className]}>
  <header class="dads-emergency-banner__header">
    <svelte:element this={`h${headingLevel}`} class="dads-emergency-banner__heading">{heading}</svelte:element>
    {#if timestamp}
      <time class="dads-emergency-banner__timestamp" {datetime}>{timestamp}</time>
    {/if}
  </header>
  <div class="dads-emergency-banner__body">
    {@render children?.()}
  </div>
  {#if link}
    <div class="dads-emergency-banner__action">
      <a class="dads-emergency-banner__button" href={link.href} target={link.target}>
        {link.label}
        {#if link.target === "_blank"}
          <span class="dads-emergency-banner__button-icon">
            <NewTabIcon class="dads-emergency-banner__button-icon-glyph" />
          </span>
        {/if}
      </a>
    </div>
  {/if}
</article>
