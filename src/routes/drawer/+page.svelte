<script lang="ts">
  import { Drawer, HamburgerMenuButton, MenuList, MenuListItem } from "#lib";

  let left = $state(false);
  let right = $state(false);
</script>

<HamburgerMenuButton onclick={() => (left = true)} />

<Drawer bind:open={left}>
  <MenuList>
    <MenuListItem label="ホーム" href="/drawer" current />
    <MenuListItem label="注文">
      <MenuListItem label="注文履歴" href="/menu-list" />
      <MenuListItem label="領収書" href="/menu-list" />
    </MenuListItem>
    <MenuListItem label="お知らせ" href="/drawer?news" />
  </MenuList>
</Drawer>

<HamburgerMenuButton label="右から開く" onclick={() => (right = true)} />

<Drawer placement="right" heading="設定" bind:open={right}>
  <MenuList>
    <MenuListItem label="プロフィール" href="/drawer" />
  </MenuList>
</Drawer>
