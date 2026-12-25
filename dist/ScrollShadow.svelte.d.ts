import type { Snippet } from "svelte";
import type { HTMLAttributes } from "svelte/elements";
type Props = Omit<HTMLAttributes<HTMLElement>, "title" | "children" | "onchange"> & {
    /** 中身の左右に空ける幅。外側の余白まで影を広げるときに使う */
    padding?: string;
    /** 横に長い中身。表など */
    children: Snippet;
};
declare const ScrollShadow: import("svelte").Component<Props, {}, "">;
type ScrollShadow = ReturnType<typeof ScrollShadow>;
export default ScrollShadow;
