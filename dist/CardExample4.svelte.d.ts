import type { Snippet } from "svelte";
import type { HTMLAttributes } from "svelte/elements";
interface Props extends HTMLAttributes<HTMLDivElement> {
    heading: string;
    headingLevel?: 2 | 3 | 4;
    /** 右上に置くボタン */
    menu?: Snippet;
    /** 下に並べるボタン。1つずつ li で囲む */
    actions?: Snippet;
}
declare const CardExample4: import("svelte").Component<Props, {}, "">;
type CardExample4 = ReturnType<typeof CardExample4>;
export default CardExample4;
