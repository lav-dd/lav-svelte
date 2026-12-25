<script lang="ts" module>
  export type MenuListVariant = "standard" | "box";
  export type MenuListSize = "regular" | "small";
</script>

<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import { setMenuList } from "./internal/menu-list.js";

  type Props = Omit<HTMLAttributes<HTMLElement>, "title" | "children" | "onchange"> & {
    /** 見出し */
    heading?: string;
    /** 見出しの段階 */
    headingLevel?: 2 | 3 | 4 | 5 | 6;
    /** standardは角丸、boxは端まで広がる四角 */
    variant?: MenuListVariant;
    size?: MenuListSize;
    /** MenuListItem を並べる */
    children: Snippet;
  };

  let {
    heading,
    headingLevel = 3,
    variant = "standard",
    size = "regular",
    children,
    class: className,
    ...rest
  }: Props = $props();

  setMenuList({
    get variant() {
      return variant;
    },
    get size() {
      return size;
    },
    depth: 0,
  });
</script>

<div {...rest} class={["dads-menu-list", className]}>
  {#if heading}
    <svelte:element this={`h${headingLevel}`} class="dads-menu-list__title" data-size={size}>
      <span class="dads-menu-list__label">{heading}</span>
    </svelte:element>
  {/if}
  <ul class="dads-menu-list__list">
    {@render children()}
  </ul>
</div>
