import type { Snippet } from "svelte";
import type { HTMLInputAttributes } from "svelte/elements";
interface Props extends Omit<HTMLInputAttributes, "size" | "type" | "value" | "children"> {
    value?: string;
    size?: "lg" | "md" | "sm";
    /** 読み上げに使う、入力欄の名前 */
    label?: string;
    buttonLabel?: string;
    /** 検索対象の選択肢。入れると、入力欄の左に選択欄が付く */
    scopes?: readonly {
        value: string;
        label: string;
    }[];
    scope?: string;
    scopeLabel?: string;
    scopeName?: string;
    /** 詳細検索の中身。検索ボタンは自動で付く */
    detail?: Snippet;
    detailLabel?: string;
    detailOpen?: boolean;
    ref?: HTMLInputElement | null;
}
declare const SearchBox: import("svelte").Component<Props, {}, "value" | "ref" | "scope" | "detailOpen">;
type SearchBox = ReturnType<typeof SearchBox>;
export default SearchBox;
