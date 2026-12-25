import type { HTMLAttributes } from "svelte/elements";
import type { ComboboxGroup, ComboboxOption } from "./combobox-select.js";
type Props = {
    options: readonly (ComboboxOption | ComboboxGroup)[];
    size?: "lg" | "md" | "sm";
    placeholder?: string;
    /** 選択解除、並び替え、選択済みのみ表示の3つを、選択肢の上に付ける */
    controls?: boolean;
    name?: string;
    form?: string;
    required?: boolean;
    disabled?: boolean;
} & ({
    multiple?: false;
    /** 選んだ項目のvalue。選んでいなければ空文字 */
    value?: string;
} | {
    multiple: true;
    /** 選んだ項目のvalueの配列 */
    value?: string[];
}) & Omit<HTMLAttributes<HTMLElement>, "children">;
declare const ComboboxSelect: import("svelte").Component<Props, {}, "value">;
type ComboboxSelect = ReturnType<typeof ComboboxSelect>;
export default ComboboxSelect;
