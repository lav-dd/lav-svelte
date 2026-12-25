import type { HTMLImgAttributes } from "svelte/elements";
interface Props extends HTMLImgAttributes {
    src: string;
    alt: string;
    href?: string;
    bordered?: boolean;
    fullWidth?: boolean;
    caption?: string;
    /** キャプションの枠 */
    captionAppearance?: "dashed" | "solid";
}
declare const Image: import("svelte").Component<Props, {}, "">;
type Image = ReturnType<typeof Image>;
export default Image;
