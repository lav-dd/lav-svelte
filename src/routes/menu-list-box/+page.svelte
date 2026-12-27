<script lang="ts">
  import { MenuListBox, MenuListBoxItem } from "#lib";

  let selected = $state("まだ選ばれていません");
</script>

<div class="row">
  <MenuListBox label="操作">
    {#each ["編集", "複製", "削除"] as label (label)}
      <MenuListBoxItem {label} onclick={() => (selected = label)} />
    {/each}
  </MenuListBox>
  <MenuListBox label="並べ替え" size="sm" appearance="filled" textWeight="bold">
    <MenuListBoxItem label="新しい順" />
    <MenuListBoxItem label="古い順" />
    <MenuListBoxItem label="おすすめ順">
      {#snippet tailIcon()}
        <svg
          class="dads-menu-list__tail-icon"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="currentcolor"
          aria-hidden="true"
        >
          <path d="m12 2 3 6.6 7 .8-5.2 4.8 1.4 7L12 17.7 5.8 21.2l1.4-7L2 9.4l7-.8 3-6.6Z" />
        </svg>
      {/snippet}
    </MenuListBoxItem>
  </MenuListBox>
</div>
<output>{selected}</output>

<style>
  .row {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    min-height: 12rem;
    align-items: start;
  }
</style>
