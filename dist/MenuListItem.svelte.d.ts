import { type Snippet } from "svelte";
import type { HTMLAnchorAttributes } from "svelte/elements";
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
declare const MenuListItem: import("svelte").Component<Props, {}, "expanded">;
type MenuListItem = ReturnType<typeof MenuListItem>;
export default MenuListItem;
