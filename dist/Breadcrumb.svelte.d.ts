import type { HTMLAttributes } from "svelte/elements";
interface Props extends HTMLAttributes<HTMLElement> {
    /** 上の階層から順に並べる。最後が今のページになる */
    items: {
        label: string;
        href?: string;
    }[];
    /** 先頭にホームのアイコンを付ける */
    home?: boolean;
    label?: string;
    /** labelを画面にも出す */
    showLabel?: boolean;
}
declare const Breadcrumb: import("svelte").Component<Props, {}, "">;
type Breadcrumb = ReturnType<typeof Breadcrumb>;
export default Breadcrumb;
