<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLDialogAttributes } from "svelte/elements";
  import CloseIcon from "./internal/CloseIcon.svelte";
  import Dialog from "./internal/Dialog.svelte";

  type Props = Omit<
    HTMLDialogAttributes,
    "title" | "open" | "onclose" | "oncancel" | "children"
  > & {
    /** 見出し */
    heading: string;
    /** 開いているか。bind:open で受け渡す */
    open?: boolean;
    /** 幅。40rem など。書かなければ中身に合わせる */
    width?: string;
    /** outerは画面ごと、innerは本文だけがスクロールする */
    scroll?: "outer" | "inner";
    /** 右上の「閉じる」を出すか */
    closeButton?: boolean;
    /** 閉じる動きが終わったあとに呼ぶ */
    onclose?: () => void;
    /** 本文 */
    children: Snippet;
    /** 下に並べるボタン */
    actions?: Snippet;
  };

  let {
    heading,
    open = $bindable(false),
    width,
    scroll = "outer",
    closeButton = true,
    onclose,
    children,
    actions,
    class: className,
    style,
    ...rest
  }: Props = $props();

  const id = $props.id();
</script>

{#snippet body()}
  <div class="dads-modal-dialog__body">{@render children()}</div>
{/snippet}

<Dialog
  {...rest}
  bind:open
  {onclose}
  class={["dads-modal-dialog", className]}
  aria-labelledby="{id}-title"
  data-scroll={scroll}
  style={[width && `--modal-dialog-width: ${width}`, style].filter(Boolean).join("; ") || undefined}
>
  <div class="dads-modal-dialog__dialog">
    <div class="dads-modal-dialog__header">
      <!-- svelte-ignore a11y_autofocus -- 開いた直後に、読み上げを見出しから始める -->
      <h2 id="{id}-title" class="dads-modal-dialog__heading" tabindex="-1" autofocus>{heading}</h2>
      {#if closeButton}
        <button class="dads-modal-dialog__close" type="button" onclick={() => (open = false)}>
          <CloseIcon class="dads-modal-dialog__close-icon" />
          閉じる
        </button>
      {/if}
    </div>
    {#if scroll === "inner"}
      <div class="dads-modal-dialog__scroll-area">{@render body()}</div>
    {:else}
      {@render body()}
    {/if}
    {#if actions}
      <div
        class="dads-modal-dialog__actions"
        style="display: flex; flex-wrap: wrap; justify-content: end; gap: 0.75rem"
      >
        {@render actions()}
      </div>
    {/if}
  </div>
</Dialog>
