export interface ComboboxOption {
    value: string;
    label: string;
    /** ラベルの下に出す補足 */
    subLabel?: string;
    /** 並び替えと検索に使う読みがな */
    sortKey?: string;
    disabled?: boolean;
}
export interface ComboboxGroup {
    group: string;
    items: readonly ComboboxOption[];
    disabled?: boolean;
}
