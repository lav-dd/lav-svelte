import type { Snippet } from "svelte";
import type { HTMLAttributes } from "svelte/elements";
interface Props extends Omit<HTMLAttributes<HTMLElement>, "children"> {
    label: string;
    size?: "lg" | "md" | "sm";
    /** ラジオボタンや日付ピッカーなど、入力欄が2つ以上あるときに付ける */
    group?: boolean;
    /** 中の入力欄のid。書かなければ自動で決まる */
    for?: string;
    requirement?: "required" | "optional";
    /** 「編集不可」など、ラベルの横に出す状態 */
    status?: string;
    support?: string;
    /** エラーの文。入れると、中の入力欄もエラーの表示になる */
    error?: string;
    /** horizontalは、幅48rem以上でラベルを左に置く */
    direction?: "vertical" | "horizontal";
    children: Snippet;
}
declare const FormControlLabel: import("svelte").Component<Props, {}, "">;
type FormControlLabel = ReturnType<typeof FormControlLabel>;
export default FormControlLabel;
