import type { HTMLAnchorAttributes } from "svelte/elements";
interface Props extends HTMLAnchorAttributes {
    href: string;
}
declare const Link: import("svelte").Component<Props, {}, "">;
type Link = ReturnType<typeof Link>;
export default Link;
