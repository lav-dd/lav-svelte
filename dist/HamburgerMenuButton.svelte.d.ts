import type { HTMLButtonAttributes } from "svelte/elements";
type Props = Omit<HTMLButtonAttributes, "children"> & {
    /** openは「メニュー」、closeは「閉じる」のボタン */
    action?: "open" | "close";
    /** ボタンの文字 */
    label?: string;
};
declare const HamburgerMenuButton: import("svelte").Component<Props, {}, "">;
type HamburgerMenuButton = ReturnType<typeof HamburgerMenuButton>;
export default HamburgerMenuButton;
