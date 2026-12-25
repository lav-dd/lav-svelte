import type { Snippet } from "svelte";
import type { HTMLDialogAttributes } from "svelte/elements";
type Props = Omit<HTMLDialogAttributes, "open" | "onclose" | "oncancel" | "children"> & {
    open?: boolean;
    onclose?: () => void;
    children: Snippet;
};
declare const Dialog: import("svelte").Component<Props, {}, "open">;
type Dialog = ReturnType<typeof Dialog>;
export default Dialog;
