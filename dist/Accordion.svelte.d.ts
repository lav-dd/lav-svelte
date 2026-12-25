import type { HTMLDetailsAttributes } from "svelte/elements";
interface Props extends HTMLDetailsAttributes {
    heading: string;
    headingLevel?: 2 | 3 | 4 | 5 | 6;
    open?: boolean;
    /** 中身の最後に「先頭に戻る」リンクを付ける */
    backLink?: boolean;
}
declare const Accordion: import("svelte").Component<Props, {}, "open">;
type Accordion = ReturnType<typeof Accordion>;
export default Accordion;
