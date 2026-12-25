import type { HTMLAttributes } from "svelte/elements";
interface Props extends HTMLAttributes<HTMLElement> {
    color?: "solid-gray-420" | "solid-gray-536" | "black";
    appearance?: "solid" | "dashed";
    width?: 1 | 2 | 3 | 4;
    /** 話題の区切りではない、飾りの線にする */
    decorative?: boolean;
}
declare const Divider: import("svelte").Component<Props, {}, "">;
type Divider = ReturnType<typeof Divider>;
export default Divider;
