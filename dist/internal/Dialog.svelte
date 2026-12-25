<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLDialogAttributes } from "svelte/elements";

  type Props = Omit<HTMLDialogAttributes, "open" | "onclose" | "oncancel" | "children"> & {
    open?: boolean;
    onclose?: () => void;
    children: Snippet;
  };

  let { open = $bindable(false), onclose, children, ...rest }: Props = $props();

  let dialog: HTMLDialogElement;

  // サーバーでは動かないので、ブラウザに出てから読み込む
  const load = () => import("lav-css/components/dialog-motion.js");

  $effect(() => {
    load();
  });

  $effect(() => {
    if (open && !dialog.open) dialog.showModal();
    else if (!open && dialog.open) load().then(({ closeDialog }) => closeDialog(dialog));
  });

  function handleCancel(event: Event) {
    // 中のファイル選択を取り消したときの cancel も、ここまで伝わってくる
    if (event.target !== dialog) return;
    event.preventDefault();
    open = false;
  }

  function handleClose() {
    // 閉じる動きの途中で open が true に戻ったときは、開き直す
    if (open && dialog.hasAttribute("data-closing")) {
      dialog.showModal();
      return;
    }
    open = false;
    onclose?.();
  }
</script>

<dialog {...rest} bind:this={dialog} oncancel={handleCancel} onclose={handleClose}>
  {@render children()}
</dialog>
