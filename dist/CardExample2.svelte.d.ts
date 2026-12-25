import type { Snippet } from "svelte";
import type { HTMLAttributes, HTMLImgAttributes } from "svelte/elements";
interface Props extends HTMLAttributes<HTMLDivElement> {
    heading: string;
    headingLevel?: 2 | 3 | 4;
    image: HTMLImgAttributes & {
        src: string;
        alt: string;
    };
    link?: {
        href: string;
        label: string;
    };
    /** 右上に置くボタン */
    menu?: Snippet;
}
declare const CardExample2: import("svelte").Component<Props, {}, "">;
type CardExample2 = ReturnType<typeof CardExample2>;
export default CardExample2;
