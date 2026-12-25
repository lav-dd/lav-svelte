import type { Snippet } from "svelte";
import type { HTMLAttributes, HTMLImgAttributes } from "svelte/elements";
interface Props extends HTMLAttributes<HTMLDivElement> {
    href: string;
    heading: string;
    headingLevel?: 2 | 3 | 4;
    label?: string;
    avatar?: HTMLImgAttributes & {
        src: string;
        alt: string;
    };
    image?: HTMLImgAttributes & {
        src: string;
        alt: string;
    };
    /** 下に並べるボタン。1つずつ li で囲む */
    actions?: Snippet;
}
declare const CardExample3: import("svelte").Component<Props, {}, "">;
type CardExample3 = ReturnType<typeof CardExample3>;
export default CardExample3;
