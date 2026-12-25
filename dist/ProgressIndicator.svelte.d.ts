import type { HTMLAttributes } from "svelte/elements";
type Props = Omit<HTMLAttributes<HTMLElement>, "title" | "children" | "onchange"> & {
    label?: string;
    /** 進み具合。0から100まで。書かなければ、同じ動きをくり返す */
    value?: number;
    /** 表示するか */
    active?: boolean;
    shape?: "circle" | "line";
    /** 文字を下に置くか、横に置くか、白い面に載せるか */
    variant?: "stacked" | "inlined" | "stacked-underlay";
    /** 始まりと終わりを、読み上げに伝えるか */
    announce?: boolean;
    /** 途中の読み上げの間隔（秒） */
    announceInterval?: number;
};
declare const ProgressIndicator: import("svelte").Component<Props, {}, "">;
type ProgressIndicator = ReturnType<typeof ProgressIndicator>;
export default ProgressIndicator;
