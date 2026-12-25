import type { HTMLAttributes } from "svelte/elements";
interface Props extends HTMLAttributes<HTMLElement> {
    headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
    size?: 64 | 57 | 45 | 36 | 32 | 28 | 24 | 20 | 18 | 16;
    /** 左に印を付ける */
    chip?: boolean;
    /** 下線の太さ（px） */
    rule?: 8 | 6 | 4 | 2;
    /** 見出しの上に置く小さい文字 */
    shoulder?: string;
}
declare const Heading: import("svelte").Component<Props, {}, "">;
type Heading = ReturnType<typeof Heading>;
export default Heading;
