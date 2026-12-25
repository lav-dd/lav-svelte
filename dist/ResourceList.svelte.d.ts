import type { Snippet } from "svelte";
import type { HTMLAttributes } from "svelte/elements";
interface Props extends HTMLAttributes<HTMLDivElement> {
    heading: string;
    headingLevel?: 2 | 3 | 4 | 5 | 6;
    appearance?: "list" | "frame";
    href?: string;
    /** checkboxはchecked、radioはgroupで選んだ値を受け取る */
    select?: "checkbox" | "radio";
    checked?: boolean;
    group?: unknown;
    name?: string;
    value?: unknown;
    disabled?: boolean;
    /** 行全体を押せるようにする。falseにすると、押せるのは見出しだけになる */
    whole?: boolean;
    /** 見出しの上の小さい文字 */
    label?: string;
    /** 見出しの下の補足 */
    support?: string;
    /** 右端の補足 */
    sub?: string;
    icon?: Snippet;
    /** 行の右に置くボタン。buttonに dads-resource-list__action-button を付ける */
    action?: Snippet;
}
declare const ResourceList: import("svelte").Component<Props, {}, "checked" | "group">;
type ResourceList = ReturnType<typeof ResourceList>;
export default ResourceList;
