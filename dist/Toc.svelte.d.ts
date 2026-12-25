export type TocItem = {
    label: string;
    /** 見出しへのリンク。#id の形で書く */
    href: string;
    children?: TocItem[];
};
import type { HTMLAttributes } from "svelte/elements";
type Props = Omit<HTMLAttributes<HTMLElement>, "title" | "children" | "onchange"> & {
    items: TocItem[];
    heading?: string;
    /** 左の枠線 */
    border?: "dotted" | "solid";
};
declare const Toc: import("svelte").Component<Props, {}, "">;
type Toc = ReturnType<typeof Toc>;
export default Toc;
