<script lang="ts">
  import type { HTMLImgAttributes } from "svelte/elements";

  interface Props extends HTMLImgAttributes {
    src: string;
    alt: string;
    href?: string;
    bordered?: boolean;
    fullWidth?: boolean;
    caption?: string;
    /** キャプションの枠 */
    captionAppearance?: "dashed" | "solid";
  }

  let {
    href,
    bordered = false,
    fullWidth = false,
    caption,
    captionAppearance,
    class: className,
    alt,
    ...rest
  }: Props = $props();
</script>

<figure class={["dads-image", className]} data-full-width={fullWidth ? "" : undefined}>
  <svelte:element
    this={href === undefined ? "div" : "a"}
    class="dads-image__image-area"
    {href}
    data-bordered={bordered ? "" : undefined}
  >
    <img {...rest} class="dads-image__img" {alt} />
  </svelte:element>
  {#if caption}
    <figcaption class="dads-image__caption" data-style={captionAppearance}>{caption}</figcaption>
  {/if}
</figure>
