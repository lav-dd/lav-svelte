import type { HTMLDetailsAttributes } from "svelte/elements";
interface Props extends HTMLDetailsAttributes {
    /** 押すと開閉する行の文字 */
    summary: string;
    open?: boolean;
    /** 中身の最後に「先頭に戻る」リンクを付ける */
    backLink?: boolean;
}
declare const Disclosure: import("svelte").Component<Props, {}, "open">;
type Disclosure = ReturnType<typeof Disclosure>;
export default Disclosure;
