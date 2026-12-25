import { getContext, setContext } from "svelte";
const key = Symbol("lav-form-control");
export const setFormControl = (control) => setContext(key, control);
export const getFormControl = () => getContext(key);
/** 空のものを除いて、idを空白でつなぐ */
export const joinIds = (...ids) => ids.filter(Boolean).join(" ") || undefined;
