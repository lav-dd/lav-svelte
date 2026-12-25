import type { HTMLAttributes } from "svelte/elements";
import type { ExistingFile } from "./file-upload.js";
interface Props extends Omit<HTMLAttributes<HTMLElement>, "children"> {
    /** 選んだファイル。エラーのあるファイルも入る */
    files?: File[];
    /** 送信済みのファイル。最初の値を一覧に出し、「解除」を押すと配列から外れる */
    existing?: ExistingFile[];
    /** 数、大きさ、種類のどれかがエラーになっている。読み取り用 */
    invalid?: boolean;
    multiple?: boolean;
    /** 選べる種類。input の accept と同じ書き方 */
    accept?: string;
    maxFiles?: number;
    /** 1ファイルの大きさの上限。5MBのように、B、KB、MB、GBで書く */
    maxFileSize?: string;
    /** 全部を合わせた大きさの上限 */
    maxTotalSize?: string;
    /** ドロップできる範囲。normalは枠の中、viewportはウィンドウ全体、noneはボタンだけ */
    dropAreaSize?: "normal" | "viewport" | "none";
    name?: string;
}
declare const FileUpload: import("svelte").Component<Props, {}, "files" | "invalid" | "existing">;
type FileUpload = ReturnType<typeof FileUpload>;
export default FileUpload;
