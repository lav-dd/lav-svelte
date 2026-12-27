<script lang="ts">
  import type { Snippet } from "svelte";

  type Props = {
    label: string;
    /** 選んだときに呼ぶ。一覧は自動で閉じる */
    onclick?: () => void;
    /** 文字の前に置くアイコン。svgに class="dads-menu-list__front-icon" を付ける */
    icon?: Snippet;
    /** 文字の後ろに置くアイコン。svgに class="dads-menu-list__tail-icon" を付ける */
    tailIcon?: Snippet;
  };

  let { label, onclick, icon, tailIcon }: Props = $props();
</script>

<li role="presentation">
  <button
    class="dads-menu-list__item"
    type="button"
    data-type="box"
    data-size="regular"
    role="menuitem"
    data-js-menu-item
    onclick={() => onclick?.()}
  >
    {@render icon?.()}
    <span class="dads-menu-list__label">
      {label}
      {@render tailIcon?.()}
    </span>
  </button>
</li>
