import type { Snippet } from "svelte";
import type { HTMLDialogAttributes } from "svelte/elements";
type Props = Omit<HTMLDialogAttributes, "title" | "open" | "onclose" | "oncancel" | "children"> & {
    /** 見出し */
    heading: string;
    /** 開いているか。bind:open で受け渡す */
    open?: boolean;
    /** 幅。40rem など。書かなければ中身に合わせる */
    width?: string;
    /** outerは画面ごと、innerは本文だけがスクロールする */
    scroll?: "outer" | "inner";
    /** 右上の「閉じる」を出すか */
    closeButton?: boolean;
    /** 閉じる動きが終わったあとに呼ぶ */
    onclose?: () => void;
    /** 本文 */
    children: Snippet;
    /** 下に並べるボタン */
    actions?: Snippet;
};
declare const ModalDialog: import("svelte").Component<Props, {}, "open">;
type ModalDialog = ReturnType<typeof ModalDialog>;
export default ModalDialog;
