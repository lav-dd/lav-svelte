<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLAttributes, HTMLImgAttributes } from "svelte/elements";

  interface Props extends HTMLAttributes<HTMLDivElement> {
    heading: string;
    headingLevel?: 2 | 3 | 4;
    image: HTMLImgAttributes & { src: string; alt: string };
    link?: { href: string; label: string };
    /** 右上に置くボタン */
    menu?: Snippet;
  }

  let {
    heading,
    headingLevel = 2,
    image,
    link,
    menu,
    class: className,
    children,
    ...rest
  }: Props = $props();
</script>

<!-- 絵が横にあるカード。狭い画面では絵が上になる -->
<div {...rest} class={["dads-card-example-2", className]}>
  <div class="dads-card-example-2__main">
    <div class="dads-card-example-2__main-header">
      <svelte:element this={`h${headingLevel}`} class="dads-card-example-2__heading">{heading}</svelte:element>
      {#if menu}
        <div class="dads-card-example-2__function">{@render menu()}</div>
      {/if}
    </div>
    <p class="dads-card-example-2__contents">{@render children?.()}</p>
    {#if link}
      <div class="dads-card-example-2__divider"></div>
      <div class="dads-card-example-2__links">
        <a class="dads-card-example-2__learn-more" href={link.href}>{link.label}</a>
      </div>
    {/if}
  </div>
  <div class="dads-card-example-2__image">
    <img {...image} alt={image.alt} class="dads-card-example-2__image-img" />
  </div>
</div>
