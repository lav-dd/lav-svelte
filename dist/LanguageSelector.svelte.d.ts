import type { HTMLAttributes } from "svelte/elements";
import { type MenuOpenerProps } from "./internal/MenuOpener.svelte";
type Props = Omit<HTMLAttributes<HTMLElement>, "title" | "children" | "onchange"> & Partial<MenuOpenerProps> & {
    /** 選べる言語。label はその言語での呼び名、href はその言語のページ */
    languages: {
        lang: string;
        label: string;
        href: string;
    }[];
    /** 今の言語。languages の lang と同じ値 */
    current: string;
};
declare const LanguageSelector: import("svelte").Component<Props, {}, "">;
type LanguageSelector = ReturnType<typeof LanguageSelector>;
export default LanguageSelector;
