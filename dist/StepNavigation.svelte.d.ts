export type StepState = "done" | "completed-1" | "completed-2" | "editing" | "error" | "skipped" | "reached";
export interface Step {
    heading: string;
    description?: string;
    /** 書かなければcurrentから決まる。前のステップはdone、今のステップはreached */
    state?: StepState;
    href?: string;
}
import type { HTMLAttributes } from "svelte/elements";
interface Props extends HTMLAttributes<HTMLElement> {
    steps: Step[];
    /** 今のステップの番号。1から数える */
    current?: number;
    orientation?: "horizontal" | "vertical";
    size?: "normal" | "small";
}
declare const StepNavigation: import("svelte").Component<Props, {}, "">;
type StepNavigation = ReturnType<typeof StepNavigation>;
export default StepNavigation;
