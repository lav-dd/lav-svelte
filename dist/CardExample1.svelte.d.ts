import type { Snippet } from "svelte";
import type { HTMLAnchorAttributes } from "svelte/elements";
interface Props extends HTMLAnchorAttributes {
    href: string;
    heading: string;
    headingLevel?: 2 | 3 | 4;
    /** 絵の代わりに置くsvg */
    icon?: Snippet;
}
declare const CardExample1: import("svelte").Component<Props, {}, "">;
type CardExample1 = ReturnType<typeof CardExample1>;
export default CardExample1;
