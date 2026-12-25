import type { MenuListSize, MenuListVariant } from "../MenuList.svelte";
type MenuListContext = {
    readonly variant: MenuListVariant;
    readonly size: MenuListSize;
    depth: number;
};
export declare const setMenuList: (context: MenuListContext) => MenuListContext;
export declare const getMenuList: () => MenuListContext;
export {};
