import type { HTMLAttributes } from "svelte/elements";
interface Props extends Omit<HTMLAttributes<HTMLElement>, "children"> {
    /** 選んだ日付。YYYY-MM-DD。選んでいなければ空文字 */
    value?: string;
    /** 選べる最初の日。YYYY-MM-DD。maxと両方書く。書かなければ前後1年 */
    min?: string;
    /** 選べる最後の日。YYYY-MM-DD */
    max?: string;
}
declare const Calendar: import("svelte").Component<Props, {}, "value">;
type Calendar = ReturnType<typeof Calendar>;
export default Calendar;
