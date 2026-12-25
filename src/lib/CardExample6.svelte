<script lang="ts">
  import type { HTMLAttributes, HTMLImgAttributes } from "svelte/elements";

  interface Props extends HTMLAttributes<HTMLDivElement> {
    heading: string;
    headingLevel?: 2 | 3 | 4;
    image: HTMLImgAttributes & { src: string; alt: string };
    checked?: boolean;
    name?: string;
    value?: unknown;
    disabled?: boolean;
  }

  let {
    heading,
    headingLevel = 2,
    image,
    checked = $bindable(false),
    name,
    value,
    disabled = false,
    class: className,
    children,
    ...rest
  }: Props = $props();

  const id = $props.id();
</script>

<!-- チェックボックスで選ぶカード -->
<div {...rest} class={["dads-card-example-6", className]}>
  <div class="dads-card-example-6__main">
    <svelte:element this={`h${headingLevel}`} class="dads-card-example-6__heading">
      <label for="{id}-input">{heading}</label>
    </svelte:element>
    <p class="dads-card-example-6__contents">{@render children?.()}</p>
  </div>
  <div class="dads-card-example-6__image">
    <span class="dads-card-example-6__checkbox">
      <span class="dads-checkbox" data-size="sm">
        <span class="dads-checkbox__checkbox">
          <input id="{id}-input" class="dads-checkbox__input" type="checkbox" {name} {value} {disabled} bind:checked />
        </span>
      </span>
    </span>
    <img {...image} alt={image.alt} class="dads-card-example-6__image-img" />
  </div>
</div>
