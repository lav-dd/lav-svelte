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
declare const MenuListBoxItem: import("svelte").Component<Props, {}, "">;
type MenuListBoxItem = ReturnType<typeof MenuListBoxItem>;
export default MenuListBoxItem;
