import type { HTMLAttributes, HTMLImgAttributes } from "svelte/elements";
interface Props extends HTMLAttributes<HTMLDivElement> {
    heading: string;
    headingLevel?: 2 | 3 | 4;
    image: HTMLImgAttributes & {
        src: string;
        alt: string;
    };
    checked?: boolean;
    name?: string;
    value?: unknown;
    disabled?: boolean;
}
declare const CardExample6: import("svelte").Component<Props, {}, "checked">;
type CardExample6 = ReturnType<typeof CardExample6>;
export default CardExample6;
