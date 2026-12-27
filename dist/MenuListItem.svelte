<script lang="ts">
  import { untrack, type Snippet } from "svelte";
  import type { HTMLAnchorAttributes } from "svelte/elements";
  import { getMenuList, setMenuList } from "./internal/menu-list.js";
  import { watch } from "./internal/mirror.js";
  import NewTabIcon from "./NewTabIcon.svelte";

  type Props = {
    label: string;
    /** リンク先。子メニューを付けるときは書かない */
    href?: string;
    /** _blankでは、文字の後ろに新規タブのアイコンが付く */
    target?: HTMLAnchorAttributes["target"];
    /** 今いるページの項目か */
    current?: boolean;
    /** 文字の前に置くアイコン。svgに class="dads-menu-list__front-icon" を付ける */
    icon?: Snippet;
    /** 文字の後ろに置くアイコン。svgに class="dads-menu-list__tail-icon" を付ける */
    tailIcon?: Snippet;
    /** 子メニューを開いているか。bind:expanded で受け渡す */
    expanded?: boolean;
    /** 子メニュー。MenuListItem を並べる */
    children?: Snippet;
  };

  let {
    label,
    href,
    target,
    current = false,
    icon,
    tailIcon,
    expanded = $bindable(false),
    children,
  }: Props = $props();

  const list = getMenuList();
  const depth = list.depth + 1;
  setMenuList({
    get variant() {
      return list.variant;
    },
    get size() {
      return list.size;
    },
    depth,
  });

  // 開閉の属性は menu-list.js が書き換えるので、ここでは最初の値だけを書く
  const initial = untrack(() => expanded);

  /** 押したときの開閉は menu-list.js が行い、その結果を expanded に写す */
  function toggle(button: HTMLButtonElement) {
    const isExpanded = () => button.getAttribute("aria-expanded") === "true";
    const script = import("lav-css/components/menu-list.js");

    $effect(() => {
      const next = expanded;
      script.then(({ toggleMenuList }) => {
        if (button.isConnected && next !== isExpanded()) toggleMenuList(button, next);
      });
    });

    return watch(button, { attributeFilter: ["aria-expanded"] }, () => {
      expanded = isExpanded();
    });
  }
</script>

{#snippet content()}
  {@render icon?.()}
  <span class="dads-menu-list__label">
    {label}
    {#if target === "_blank" && !children}
      <NewTabIcon class="dads-menu-list__tail-icon" />
    {/if}
    {@render tailIcon?.()}
  </span>
{/snippet}

<li>
  {#if children}
    <button
      class="dads-menu-list__item"
      type="button"
      data-type={list.variant}
      data-size={list.size}
      aria-expanded={initial}
      data-expanded={initial ? "" : undefined}
      {@attach toggle}
    >
      {@render content()}
      <svg
        class="dads-menu-list__end-icon"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="currentcolor"
        aria-hidden="true"
      >
        <path d="M12.5 17.1 3.5 8l1-1 8 8 8-8 1 1-9 9.1Z" />
      </svg>
    </button>
    <ul class="dads-menu-list__list" style="--menu-list-indentation: {depth}" hidden={!initial}>
      {@render children()}
    </ul>
  {:else}
    <a
      class="dads-menu-list__item"
      {href}
      {target}
      data-type={list.variant}
      data-size={list.size}
      data-current={current ? "" : undefined}
      aria-current={current ? "page" : undefined}
    >
      {@render content()}
    </a>
  {/if}
</li>
