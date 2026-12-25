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
