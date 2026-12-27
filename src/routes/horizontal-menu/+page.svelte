<script lang="ts">
  import {
    HorizontalMenu,
    HorizontalMenuItem,
    MegaMenuBanner,
    MegaMenuBannerMenu,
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
  <HorizontalMenuItem label="特集">
    <MegaMenuTitle
      heading="特集"
      link={{ label: "すべての特集", href: "/horizontal-menu?features" }}
    />
    <MegaMenuBannerMenu>
      <MegaMenuBanner
        label="春の新商品"
        href="/horizontal-menu?spring"
        image={{ src: "/images/slide-1.svg", width: 960, height: 540 }}
      />
    </MegaMenuBannerMenu>
    <MegaMenuBannerMenu>
      <MegaMenuBanner
        label="店舗の案内"
        href="/horizontal-menu?shops"
        target="_blank"
        image={{ src: "/images/slide-1.svg", width: 960, height: 540 }}
      />
    </MegaMenuBannerMenu>
  </HorizontalMenuItem>
  <HorizontalMenuItem label="お知らせ" href="/horizontal-menu?news" />
</HorizontalMenu>
