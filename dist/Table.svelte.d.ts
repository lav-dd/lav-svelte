import type { HTMLTableAttributes } from "svelte/elements";
interface Props extends HTMLTableAttributes {
    /** denseは行を詰める */
    size?: "dense";
    width?: "full";
    /** セルの罫線。trueは四方。"top bottom" のように並べられる */
    cellBorder?: true | string;
    rowStripe?: boolean;
    rowHoverHighlight?: boolean;
    /** チェックした行に色を付ける */
    selectable?: boolean;
    caption?: string;
}
declare const Table: import("svelte").Component<Props, {}, "">;
type Table = ReturnType<typeof Table>;
export default Table;
