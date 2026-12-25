<script lang="ts">
  import {
    HorizontalMenu,
    HorizontalMenuItem,
    MegaMenuColumn,
    MegaMenuTitle,
    MenuListItem,
  } from "#lib";
</script>

<HorizontalMenu label="メインメニュー" style="width: 100%">
  <HorizontalMenuItem label="ホーム" href="/horizontal-menu" current />
  <HorizontalMenuItem label="商品">
    <MegaMenuTitle
      heading="商品"
      description="カテゴリーや目的から商品を探せます。"
      link={{ label: "すべての商品", href: "/horizontal-menu?all" }}
    />
    <MegaMenuColumn heading="カテゴリー">
      <MenuListItem label="文房具" href="/horizontal-menu?stationery" />
      <MenuListItem label="バッグ" href="/horizontal-menu?bags" />
    </MegaMenuColumn>
    <MegaMenuColumn heading="目的で探す">
      <MenuListItem label="贈り物" href="/horizontal-menu?gifts" />
    </MegaMenuColumn>
  </HorizontalMenuItem>
  <HorizontalMenuItem label="お知らせ" href="/horizontal-menu?news" />
</HorizontalMenu>
