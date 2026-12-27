import type { Snippet } from "svelte";
import type { HTMLAnchorAttributes } from "svelte/elements";
type Props = {
    label: string;
    href: string;
    /** _blankでは、文字の後ろに新規タブのアイコンが付く */
    target?: HTMLAnchorAttributes["target"];
    /** 画像。widthとheightは画像の本来の大きさ */
    image: {
        src: string;
        width: number;
        height: number;
    };
    /** 文字の前に置くアイコン。svgに class="dads-mega-menu__banner-front-icon" を付ける */
    icon?: Snippet;
};
declare const MegaMenuBanner: import("svelte").Component<Props, {}, "">;
type MegaMenuBanner = ReturnType<typeof MegaMenuBanner>;
export default MegaMenuBanner;
