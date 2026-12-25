<script lang="ts">
  import type { Snippet } from "svelte";

  type Props = {
    label: string;
    /** 選んだときに呼ぶ。一覧は自動で閉じる */
    onclick?: () => void;
    /** 文字の前に置くアイコン。svgに class="dads-menu-list__front-icon" を付ける */
    icon?: Snippet;
  };

  let { label, onclick, icon }: Props = $props();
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
    <span class="dads-menu-list__label">{label}</span>
  </button>
</li>
