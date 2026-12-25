import type { Snippet } from "svelte";
import type { HTMLAttributes } from "svelte/elements";
import { type MenuOpenerProps } from "./internal/MenuOpener.svelte";
type Props = Omit<HTMLAttributes<HTMLElement>, "title" | "children" | "onchange"> & MenuOpenerProps & {
    /** ボタンの文字の前に置くアイコン。svgに class="dads-menu-list-box__opener-icon" を付ける */
    icon?: Snippet;
    /** MenuListBoxItem を並べる */
    children: Snippet;
};
declare const MenuListBox: import("svelte").Component<Props, {}, "">;
type MenuListBox = ReturnType<typeof MenuListBox>;
export default MenuListBox;
