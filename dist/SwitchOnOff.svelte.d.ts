import type { HTMLButtonAttributes } from "svelte/elements";
interface Props extends Omit<HTMLButtonAttributes, "type" | "value" | "role" | "children"> {
    checked?: boolean;
    /** nameを付けると、オンのときにフォームから送る値。初期値は on */
    value?: string;
    ref?: HTMLButtonElement | null;
}
declare const SwitchOnOff: import("svelte").Component<Props, {}, "checked" | "ref">;
type SwitchOnOff = ReturnType<typeof SwitchOnOff>;
export default SwitchOnOff;
