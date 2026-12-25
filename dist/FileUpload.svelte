<script lang="ts">
  import { onMount, untrack } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import Button from "./Button.svelte";
  import type { ExistingFile } from "./file-upload.js";
  import { getFormControl, joinIds } from "./form-control.js";
  import { prepareCustomElements } from "./internal/custom-elements.js";

  interface FileUploadElement extends HTMLElement {
    files: { id: string; isExisting: boolean; file?: File }[];
    errors: string[];
    addFiles(files: File[]): void;
    removeFile(id: string): void;
  }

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

  let {
    files = $bindable(),
    existing = $bindable(),
    invalid = $bindable(),
    multiple = false,
    accept,
    maxFiles,
    maxFileSize,
    maxTotalSize,
    dropAreaSize = "normal",
    name,
    id,
    class: className,
    "aria-describedby": describedby,
    ...rest
  }: Props = $props();

  prepareCustomElements();

  const control = getFormControl();
  const uid = $props.id();

  let element = $state<FileUploadElement | null>(null);
  let ready = $state(false);

  // 一覧の項目は file-upload.js が消すので、Svelteからは最初に並べるだけにする
  const initial = untrack(() => [...(existing ?? [])]);
  const originals = new Map<string, ExistingFile>();

  onMount(() => {
    // 要素はファイルが変わったことを知らせないが、そのたびに data-multiple を付け直す
    const observer = new MutationObserver(receive);

    (async () => {
      // カスタム要素の登録はブラウザでしかできない
      await import("lav-css/components/file-upload.js");
      await import("lav-css/components/file-upload-motion.js");
      if (!element) return;
      element.files
        .filter((file) => file.isExisting)
        .forEach((file, index) => originals.set(file.id, initial[index]!));
      observer.observe(element, { attributeFilter: ["data-multiple"] });
      ready = true;
    })();

    return () => observer.disconnect();
  });

  function receive() {
    if (!element) return;
    const rows = element.files;
    files = rows.flatMap(({ file }) => file ?? []);
    if (existing) existing = rows.flatMap((row) => originals.get(row.id) ?? []);
    invalid = element.errors.length > 0;
  }

  $effect(() => {
    const next = files ?? [];
    if (!ready || !element) return;
    const rows = element.files.filter((row) => row.file);
    for (const row of rows) if (!next.includes(row.file!)) element.removeFile(row.id);
    const added = next.filter((file) => !rows.some((row) => row.file === file));
    if (added.length) element.addFiles(added);
  });

  function formatSize(bytes: number) {
    if (bytes === 0) return "0B";
    const unit = Math.min(3, Math.floor(Math.log(bytes) / Math.log(1024)));
    return `${Number((bytes / 1024 ** unit).toFixed(unit && 1))}${["B", "KB", "MB", "GB"][unit]}`;
  }
</script>

{#snippet item(file?: ExistingFile)}
  <li class="dads-file-upload__file-item">
    <div class="dads-file-upload__file-marker"></div>
    <div class="dads-file-upload__file-info" data-js-file-info>
      <p>
        <span class="dads-file-upload__file-name" data-slot="fileName">{file?.name}</span>
        <span class="dads-file-upload__file-meta">
          <span data-slot="fileSize">{file && formatSize(file.size)}</span>（<span
            data-slot="fileSizeBytes">{file?.size.toLocaleString("ja-JP")}</span
          >バイト）
        </span>
      </p>
    </div>
    <Button class="dads-file-upload__remove-button" variant="text" size="xs" data-js-remove-button>解除</Button>
  </li>
{/snippet}

{#snippet choose()}
  <div class="dads-file-upload__button-area">
    <Button
      id="{uid}-button"
      variant="outline"
      aria-labelledby={joinIds(control?.labelId, `${uid}-button`)}
      aria-describedby={joinIds(`${uid}-selected`, `${uid}-errors`, control?.describedby, describedby)}
      data-js-select-button
    >
      ファイルを選択
    </Button>
    {#if dropAreaSize !== "none"}
      <span>または、</span>
      <span>このエリア内にドラッグ＆ドロップ</span>
    {/if}
  </div>
{/snippet}

<!-- file-upload.js は、つながったときの形に合わせて動くので、形が変わったら作り直す -->
{#key dropAreaSize}
  <dads-file-upload
    {...rest}
    bind:this={element}
    class={["dads-file-upload", className]}
    max-files={maxFiles}
    max-file-size={maxFileSize}
    max-total-size={maxTotalSize}
    data-drop-area-size={dropAreaSize === "viewport" ? undefined : "normal"}
  >
    <input
      id={id ?? control?.id ?? `${uid}-input`}
      class="dads-file-upload__input"
      type="file"
      {name}
      {multiple}
      {accept}
      data-js-input
    />
    <div class="dads-u-visually-hidden" aria-live="polite" data-js-announcer></div>
    <div class="dads-u-visually-hidden" aria-live="assertive" data-js-announcer-assertive></div>
    <div class="dads-file-upload__inner">
      {#if dropAreaSize === "none"}
        {@render choose()}
      {:else}
        <div class="dads-file-upload__drop-area" data-js-drop-area>{@render choose()}</div>
      {/if}
      <p id="{uid}-selected" class="dads-file-upload__select-summary" data-js-select-summary></p>
      <ul id="{uid}-errors" class="dads-file-upload__error-messages" data-js-error-messages></ul>
      <ul class="dads-file-upload__file-list" hidden={initial.length === 0} data-js-file-list>
        {#each initial as file (file)}
          {@render item(file)}
        {/each}
      </ul>
    </div>
    {#if dropAreaSize === "viewport"}
      <div class="dads-file-upload__viewport-overlay" data-js-viewport-overlay hidden>
        <div class="dads-file-upload__viewport-overlay-message">
          <span class="dads-file-upload__viewport-overlay-label" data-js-viewport-overlay-label hidden></span>
          <span>このエリア内にファイルを</span><span>ドラッグ＆ドロップ</span>
        </div>
      </div>
    {/if}
    <template data-js-template>{@render item()}</template>
  </dads-file-upload>
{/key}
