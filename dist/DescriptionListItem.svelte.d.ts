import type { Snippet } from "svelte";
import type { HTMLAttributes } from "svelte/elements";
interface Props extends HTMLAttributes<HTMLDivElement> {
    term: string;
    /** 項目名の前に置く番号かアイコン */
    marker?: string | Snippet;
}
declare const DescriptionListItem: import("svelte").Component<Props, {}, "">;
type DescriptionListItem = ReturnType<typeof DescriptionListItem>;
export default DescriptionListItem;
