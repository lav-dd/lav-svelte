export type MenuOpenerProps = {
    /** ボタンの文字 */
    label: string;
    size?: "md" | "sm";
    appearance?: "text" | "outlined" | "filled";
    textWeight?: "normal" | "bold";
};
import type { Snippet } from "svelte";
import type { HTMLButtonAttributes } from "svelte/elements";
type $$ComponentProps = MenuOpenerProps & {
    icon?: Snippet;
} & HTMLButtonAttributes;
declare const MenuOpener: import("svelte").Component<$$ComponentProps, {}, "">;
type MenuOpener = ReturnType<typeof MenuOpener>;
export default MenuOpener;
