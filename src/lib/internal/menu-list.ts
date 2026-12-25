import { getContext, setContext } from "svelte";
import type { MenuListSize, MenuListVariant } from "../MenuList.svelte";

type MenuListContext = {
  readonly variant: MenuListVariant;
  readonly size: MenuListSize;
  depth: number;
};

const key = Symbol("lav-menu-list");

export const setMenuList = (context: MenuListContext) => setContext(key, context);
export const getMenuList = () => getContext<MenuListContext>(key);
