import { getContext, setContext } from "svelte";
const key = Symbol("lav-menu-list");
export const setMenuList = (context) => setContext(key, context);
export const getMenuList = () => getContext(key);
