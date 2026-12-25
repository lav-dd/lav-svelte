import type { HTMLThAttributes } from "svelte/elements";
interface Props extends Omit<HTMLThAttributes, "onclick"> {
    /** 並べ替えの向き。行の並べ替えは使う側で行う */
    sort?: "ascending" | "descending";
    onclick?: (event: MouseEvent) => void;
}
declare const TableSortHeader: import("svelte").Component<Props, {}, "">;
type TableSortHeader = ReturnType<typeof TableSortHeader>;
export default TableSortHeader;
