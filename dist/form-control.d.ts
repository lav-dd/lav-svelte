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
export declare const setFormControl: (control: FormControl) => FormControl;
export declare const getFormControl: () => FormControl | undefined;
/** 空のものを除いて、idを空白でつなぐ */
export declare const joinIds: (...ids: (string | null | undefined | false)[]) => string | undefined;
