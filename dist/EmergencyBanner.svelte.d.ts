import type { HTMLAttributes } from "svelte/elements";
interface Props extends HTMLAttributes<HTMLElement> {
    heading: string;
    headingLevel?: 2 | 3 | 4 | 5 | 6;
    /** 更新日時として見せる文字 */
    timestamp?: string;
    /** 更新日時の機械用の形。2026-12-24T06:00:00+09:00 など */
    datetime?: string;
    /** 詳しいページへのリンク */
    link?: {
        href: string;
        label: string;
        target?: "_blank";
    };
}
declare const EmergencyBanner: import("svelte").Component<Props, {}, "">;
type EmergencyBanner = ReturnType<typeof EmergencyBanner>;
export default EmergencyBanner;
