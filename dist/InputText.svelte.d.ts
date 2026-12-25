import type { HTMLInputAttributes } from "svelte/elements";
interface Props extends Omit<HTMLInputAttributes, "size"> {
    value?: string | number | null;
    size?: "lg" | "md" | "sm";
    ref?: HTMLInputElement | null;
}
declare const InputText: import("svelte").Component<Props, {}, "value" | "ref">;
type InputText = ReturnType<typeof InputText>;
export default InputText;
