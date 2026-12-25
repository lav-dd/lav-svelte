<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLAttributes, HTMLImgAttributes } from "svelte/elements";

  interface Props extends HTMLAttributes<HTMLDivElement> {
    href: string;
    heading: string;
    headingLevel?: 2 | 3 | 4;
    image: HTMLImgAttributes & { src: string; alt: string };
    month: number;
    day: number;
    label?: string;
    /** 下に並べるボタン。1つずつ li で囲む */
    actions?: Snippet;
  }

  let {
    href,
    heading,
    headingLevel = 2,
    image,
    month,
    day,
    label,
    actions,
    class: className,
    children,
    ...rest
  }: Props = $props();
</script>

<!-- 絵の上に日付が載るカード -->
<div {...rest} class={["dads-card-example-5", className]}>
  <a class="dads-card-example-5__link" {href}>
    <svelte:element this={`h${headingLevel}`} class="dads-card-example-5__heading">
      <img {...image} alt={image.alt} class="dads-card-example-5__image-img" />
      <span class="dads-card-example-5__image-label">
        <span class="dads-card-example-5__month">{month}月</span>
        <span class="dads-card-example-5__date">{day}<span class="dads-u-visually-hidden">日</span></span>
      </span>
      {#if label}
        <span class="dads-card-example-5__label">{label}</span>
      {/if}
      <b class="dads-card-example-5__title">{heading}</b>
    </svelte:element>
  </a>
  <div class="dads-card-example-5__sub">
    <div class="dads-card-example-5__contents">{@render children?.()}</div>
    {#if actions}
      <ul class="dads-card-example-5__actions">{@render actions()}</ul>
    {/if}
  </div>
</div>
