import type { HTMLAttributes } from "svelte/elements";
interface Props extends HTMLAttributes<HTMLSpanElement> {
    appearance?: "text" | "outlined" | "filled-1" | "filled-2";
    color?: "gray" | "blue" | "light-blue" | "cyan" | "green" | "lime" | "yellow" | "orange" | "red" | "magenta" | "purple";
}
declare const ChipLabel: import("svelte").Component<Props, {}, "">;
type ChipLabel = ReturnType<typeof ChipLabel>;
export default ChipLabel;
