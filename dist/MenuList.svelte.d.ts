export type MenuListVariant = "standard" | "box";
export type MenuListSize = "regular" | "small";
import type { Snippet } from "svelte";
import type { HTMLAttributes } from "svelte/elements";
type Props = Omit<HTMLAttributes<HTMLElement>, "title" | "children" | "onchange"> & {
    /** 見出し */
    heading?: string;
    /** 見出しの段階 */
    headingLevel?: 2 | 3 | 4 | 5 | 6;
    /** standardは角丸、boxは端まで広がる四角 */
    variant?: MenuListVariant;
    size?: MenuListSize;
    /** MenuListItem を並べる */
    children: Snippet;
};
declare const MenuList: import("svelte").Component<Props, {}, "">;
type MenuList = ReturnType<typeof MenuList>;
export default MenuList;
