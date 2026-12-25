import type { Snippet } from "svelte";
import type { HTMLAnchorAttributes } from "svelte/elements";
interface Props extends HTMLAnchorAttributes {
    href: string;
    /** 文字の前のアイコン。svgに dads-utility-link__lead-icon を付ける */
    icon?: Snippet;
}
declare const UtilityLink: import("svelte").Component<Props, {}, "">;
type UtilityLink = ReturnType<typeof UtilityLink>;
export default UtilityLink;
