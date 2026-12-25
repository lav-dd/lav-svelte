import type { Snippet } from "svelte";
import type { HTMLAttributes, HTMLImgAttributes } from "svelte/elements";
interface Props extends HTMLAttributes<HTMLDivElement> {
    href: string;
    heading: string;
    headingLevel?: 2 | 3 | 4;
    image: HTMLImgAttributes & {
        src: string;
        alt: string;
    };
    month: number;
    day: number;
    label?: string;
    /** 下に並べるボタン。1つずつ li で囲む */
    actions?: Snippet;
}
declare const CardExample5: import("svelte").Component<Props, {}, "">;
type CardExample5 = ReturnType<typeof CardExample5>;
export default CardExample5;
