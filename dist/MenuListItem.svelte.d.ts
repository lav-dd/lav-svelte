import { type Snippet } from "svelte";
type Props = {
    label: string;
    /** リンク先。子メニューを付けるときは書かない */
    href?: string;
    /** 今いるページの項目か */
    current?: boolean;
    /** 文字の前に置くアイコン。svgに class="dads-menu-list__front-icon" を付ける */
    icon?: Snippet;
    /** 子メニューを開いているか。bind:expanded で受け渡す */
    expanded?: boolean;
    /** 子メニュー。MenuListItem を並べる */
    children?: Snippet;
};
declare const MenuListItem: import("svelte").Component<Props, {}, "expanded">;
type MenuListItem = ReturnType<typeof MenuListItem>;
export default MenuListItem;
