import type { HTMLButtonAttributes } from "svelte/elements";
type Props = Omit<HTMLButtonAttributes, "children"> & {
    /** openは「メニュー」、closeは「閉じる」のボタン */
    action?: "open" | "close";
    /** 読み上げに使う名前。図の中の文字は変わらない */
    label?: string;
};
declare const HamburgerMenuIconButton: import("svelte").Component<Props, {}, "">;
type HamburgerMenuIconButton = ReturnType<typeof HamburgerMenuIconButton>;
export default HamburgerMenuIconButton;
