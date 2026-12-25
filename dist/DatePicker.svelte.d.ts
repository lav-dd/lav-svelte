import type { HTMLAttributes } from "svelte/elements";
interface Props extends Omit<HTMLAttributes<HTMLElement>, "children"> {
    /** 日付。YYYY-MM-DD。年月日がそろっていないときや、ない日付のときは空文字 */
    value?: string;
    /** 何か入力されているのに、日付として正しくない。読み取り用 */
    invalid?: boolean;
    /** consolidatedは年月日を1つの枠にまとめ、separatedは3つに分ける */
    variant?: "consolidated" | "separated";
    size?: "lg" | "md" | "sm";
    /** カレンダーから選ぶボタンを付ける */
    calendar?: boolean;
    /** カレンダーで選べる最初の日。YYYY-MM-DD。maxと両方書く。書かなければ前後1年 */
    min?: string;
    /** カレンダーで選べる最後の日。YYYY-MM-DD */
    max?: string;
    /** 付けると、フォームからvalueを送る */
    name?: string;
    disabled?: boolean;
    readonly?: boolean;
}
declare const DatePicker: import("svelte").Component<Props, {}, "value" | "invalid">;
type DatePicker = ReturnType<typeof DatePicker>;
export default DatePicker;
