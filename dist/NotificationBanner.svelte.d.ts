declare const icons: {
    success: string[];
    error: string[];
    warning: string[];
    "info-1": string[];
    "info-2": string[];
};
import { type Snippet } from "svelte";
import type { HTMLAttributes } from "svelte/elements";
type Props = Omit<HTMLAttributes<HTMLElement>, "title" | "children" | "onchange" | "hidden"> & {
    heading: string;
    /** 種類。info-1は紫、info-2は灰色 */
    variant?: keyof typeof icons;
    /** color-chipは左に帯が付く */
    appearance?: "standard" | "color-chip";
    /** 見出しの段階 */
    headingLevel?: 2 | 3 | 4 | 5 | 6;
    /** 出しているか。bind:open で受け渡す */
    open?: boolean;
    /** 「閉じる」を出すか。幅48rem未満では、アイコンだけのボタンになる */
    closeButton?: boolean;
    /** 閉じる動きが終わったあとに呼ぶ */
    onclose?: () => void;
    /** 本文 */
    children?: Snippet;
    /** 下に並べるボタン */
    actions?: Snippet;
};
declare const NotificationBanner: import("svelte").Component<Props, {}, "open">;
type NotificationBanner = ReturnType<typeof NotificationBanner>;
export default NotificationBanner;
