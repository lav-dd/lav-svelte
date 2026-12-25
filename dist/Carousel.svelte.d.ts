export type CarouselSlide = {
    src: string;
    /** 画像の説明 */
    alt: string;
    /** 画像の本来の大きさ。縦横比は全部の画像で揃える */
    width: number;
    height: number;
    /** 押したときに開くページ */
    href?: string;
};
import type { HTMLAttributes } from "svelte/elements";
type Props = Omit<HTMLAttributes<HTMLElement>, "title" | "children" | "onchange"> & {
    /** 上に出す見出し */
    heading?: string;
    /** 見出しを出さないときの名前。読み上げに使う */
    label?: string;
    slides: CarouselSlide[];
    /** 今の画像の番号。0から数える。bind:index で受け渡す */
    index?: number;
};
declare const Carousel: import("svelte").Component<Props, {}, "index">;
type Carousel = ReturnType<typeof Carousel>;
export default Carousel;
