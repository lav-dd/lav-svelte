<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import MenuOpener, { type MenuOpenerProps } from "./internal/MenuOpener.svelte";
  import { prepareCustomElements } from "./internal/custom-elements.js";

  type Props = Omit<HTMLAttributes<HTMLElement>, "title" | "children" | "onchange"> &
    MenuOpenerProps & {
      /** ボタンの文字の前に置くアイコン。svgに class="dads-menu-list-box__opener-icon" を付ける */
      icon?: Snippet;
      /** MenuListBoxItem を並べる */
      children: Snippet;
    };

  let {
    label,
    size = "md",
    appearance = "outlined",
    textWeight = "normal",
    icon,
    children,
    class: className,
    ...rest
  }: Props = $props();

  prepareCustomElements();

  const id = $props.id();

  $effect(() => {
    import("lav-css/components/menu-list-box.js");
    import("lav-css/components/menu-list-box-motion.js");
  });
</script>

<dads-menu-list-box {...rest} class={["dads-menu-list-box", className]}>
  <MenuOpener
    {label}
    {size}
    {appearance}
    {textWeight}
    {icon}
    id="{id}-opener"
    aria-controls="{id}-menu"
    aria-haspopup="menu"
  />
  <div class="dads-menu-list-box__popup" data-js-popup hidden>
    <div class="dads-menu-list">
      <ul
        id="{id}-menu"
        class="dads-menu-list__list"
        data-js-menu
        role="menu"
        aria-labelledby="{id}-opener"
      >
        {@render children()}
      </ul>
    </div>
  </div>
</dads-menu-list-box>
