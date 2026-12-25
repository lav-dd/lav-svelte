import type { Snippet } from "svelte";
import type { HTMLDialogAttributes } from "svelte/elements";
type Props = Omit<HTMLDialogAttributes, "title" | "open" | "onclose" | "oncancel" | "children"> & {
    /** 読み上げ用の見出し */
    heading?: string;
    /** 開いているか。bind:open で受け渡す */
    open?: boolean;
    /** 開く側 */
    placement?: "left" | "right";
    /** 閉じる動きが終わったあとに呼ぶ */
    onclose?: () => void;
    children: Snippet;
};
declare const Drawer: import("svelte").Component<Props, {}, "open">;
type Drawer = ReturnType<typeof Drawer>;
export default Drawer;
