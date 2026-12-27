<script lang="ts">
  import type { Snippet } from "svelte";
  import { isLeaving } from "./internal/links.js";
  import { prepareCustomElements } from "./internal/custom-elements.js";

  type Props = {
    label: string;
    /** リンク先。メガメニューを開く項目には書かない */
    href?: string;
    /** 今いるページの項目か */
    current?: boolean;
    /** 文字の前に置くアイコン。svgに class="dads-horizontal-menu__front-icon" を付ける */
    icon?: Snippet;
    /** 開く面の中身。MegaMenuTitle、MegaMenuColumn、MegaMenuBannerMenu を並べる */
    children?: Snippet;
  };

  let { label, href, current = false, icon, children }: Props = $props();

  prepareCustomElements();

  const id = $props.id();

  function megaMenu(node: HTMLElement) {
    import("lav-css/components/mega-menu.js");
    import("lav-css/components/mega-menu-motion.js");
    const handle = (event: MouseEvent) => {
      if (isLeaving(event)) node.hidePopover();
    };
    node.addEventListener("click", handle);
    return () => node.removeEventListener("click", handle);
  }
</script>

{#snippet content()}
  {@render icon?.()}
  <span class="dads-horizontal-menu__label">{label}</span>
{/snippet}

<li class="dads-horizontal-menu__item">
  {#if children}
    <button class="dads-horizontal-menu__item-inner" type="button" popovertarget="{id}-menu">
      {@render content()}
      <svg
        class="dads-horizontal-menu__chevron"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path d="M12 17L3 8L4 7L12 15L20 7L21 8L12 17Z" fill="currentcolor" />
      </svg>
    </button>
    <dads-mega-menu id="{id}-menu" class="dads-mega-menu" popover="auto" {@attach megaMenu}>
      {@render children()}
    </dads-mega-menu>
  {:else}
    <a class="dads-horizontal-menu__item-inner" {href} aria-current={current ? "page" : undefined}>
      {@render content()}
    </a>
  {/if}
</li>
