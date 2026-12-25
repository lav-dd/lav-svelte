import { getContext, setContext } from "svelte";

/** FormControlLabelが、中の入力欄に渡す値 */
export interface FormControl {
  /** ラベルと結び付けるid。選択肢のグループでは使わない */
  readonly id: string | undefined;
  /** 補足とエラーのid。選択肢のグループでは、fieldsetが読み上げるので使わない */
  readonly describedby: string | undefined;
  readonly labelId: string;
  readonly name: string;
  readonly invalid: boolean;
}

const key = Symbol("lav-form-control");

export const setFormControl = (control: FormControl) => setContext(key, control);
export const getFormControl = () => getContext<FormControl | undefined>(key);

/** 空のものを除いて、idを空白でつなぐ */
export const joinIds = (...ids: (string | null | undefined | false)[]) =>
  ids.filter(Boolean).join(" ") || undefined;
