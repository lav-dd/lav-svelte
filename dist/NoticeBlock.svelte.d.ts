import type { HTMLAttributes } from "svelte/elements";
interface Props extends HTMLAttributes<HTMLDivElement> {
    appearance?: "border-rounded" | "border-solid" | "fill-rounded" | "fill-solid";
    /** light-blueは、lavでは紫になる */
    color?: "gray" | "light-blue";
    heading?: string;
    /** 書かなければ、headingは見出しではなくただの文字になる */
    headingLevel?: 2 | 3 | 4 | 5 | 6;
}
declare const NoticeBlock: import("svelte").Component<Props, {}, "">;
type NoticeBlock = ReturnType<typeof NoticeBlock>;
export default NoticeBlock;
