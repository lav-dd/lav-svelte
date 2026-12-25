import type { Snippet } from "svelte";
import type { HTMLAttributes } from "svelte/elements";
type Props = Omit<HTMLAttributes<HTMLElement>, "title" | "children" | "onchange"> & {
    /** メニューの名前。読み上げに使う */
    label: string;
    /** HorizontalMenuItem を並べる */
    children: Snippet;
};
declare const HorizontalMenu: import("svelte").Component<Props, {}, "">;
type HorizontalMenu = ReturnType<typeof HorizontalMenu>;
export default HorizontalMenu;
