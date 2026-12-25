<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLAttributes, HTMLImgAttributes } from "svelte/elements";

  interface Props extends HTMLAttributes<HTMLDivElement> {
    href: string;
    heading: string;
    headingLevel?: 2 | 3 | 4;
    label?: string;
    avatar?: HTMLImgAttributes & { src: string; alt: string };
    image?: HTMLImgAttributes & { src: string; alt: string };
    /** 下に並べるボタン。1つずつ li で囲む */
    actions?: Snippet;
  }

  let {
    href,
    heading,
    headingLevel = 2,
    label,
    avatar,
    image,
    actions,
    class: className,
    children,
    ...rest
  }: Props = $props();
</script>

<!-- 見出しがリンクのカード。著者のアイコンを付けられる -->
<div {...rest} class={["dads-card-example-3", className]}>
  <div class="dads-card-example-3__main">
    <div class="dads-card-example-3__main-header">
      <div class="dads-card-example-3__heading">
        <svelte:element this={`h${headingLevel}`} class="dads-card-example-3__title">
          <a class="dads-link" {href}>{heading}</a>
        </svelte:element>
        {#if label}
          <span class="dads-card-example-3__label">{label}</span>
        {/if}
      </div>
      {#if avatar}
        <img width="64" height="64" {...avatar} alt={avatar.alt} class="dads-card-example-3__avatar" />
      {/if}
    </div>
    <div class="dads-card-example-3__contents">
      <p>{@render children?.()}</p>
    </div>
  </div>
  {#if image || actions}
    <div class="dads-card-example-3__sub">
      {#if image}
        <div class="dads-card-example-3__contents">
          <p><img {...image} alt={image.alt} /></p>
        </div>
      {/if}
      {#if actions}
        <ul class="dads-card-example-3__actions">{@render actions()}</ul>
      {/if}
    </div>
  {/if}
</div>
