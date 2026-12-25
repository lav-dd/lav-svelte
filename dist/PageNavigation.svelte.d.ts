import type { HTMLAttributes } from "svelte/elements";
type Props = Omit<HTMLAttributes<HTMLElement>, "title" | "children" | "onchange"> & {
    /** 全部のページ数 */
    total: number;
    /** 今のページ。1から数える。bind:page で受け渡す */
    page?: number;
    /** arrowは矢印だけ、ほかは文字付き */
    variant?: "arrow" | "text" | "outline";
    size?: "lg" | "md" | "sm" | "xs";
    /** ナビゲーションの名前。読み上げに使う */
    label?: string;
    /** ページを移ったあとに呼ぶ */
    onchange?: (page: number) => void;
};
declare const PageNavigation: import("svelte").Component<Props, {}, "page">;
type PageNavigation = ReturnType<typeof PageNavigation>;
export default PageNavigation;
