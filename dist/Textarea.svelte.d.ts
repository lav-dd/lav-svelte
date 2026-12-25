import type { HTMLTextareaAttributes } from "svelte/elements";
interface Props extends HTMLTextareaAttributes {
    value?: string;
    /** 文字数の上限。入力した数を下に出す。超えても入力は止めず、フォームの送信を止める */
    max?: number;
    ref?: HTMLTextAreaElement | null;
}
declare const Textarea: import("svelte").Component<Props, {}, "value" | "ref">;
type Textarea = ReturnType<typeof Textarea>;
export default Textarea;
