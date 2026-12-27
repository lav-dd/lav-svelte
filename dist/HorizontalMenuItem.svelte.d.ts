import type { Snippet } from "svelte";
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
declare const HorizontalMenuItem: import("svelte").Component<Props, {}, "">;
type HorizontalMenuItem = ReturnType<typeof HorizontalMenuItem>;
export default HorizontalMenuItem;
