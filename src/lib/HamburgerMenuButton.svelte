<script lang="ts">
  import type { HTMLButtonAttributes } from "svelte/elements";
  import CloseIcon from "./internal/CloseIcon.svelte";

  type Props = Omit<HTMLButtonAttributes, "children"> & {
    /** openは「メニュー」、closeは「閉じる」のボタン */
    action?: "open" | "close";
    /** ボタンの文字 */
    label?: string;
  };

  let {
    action = "open",
    label = action === "open" ? "メニュー" : "閉じる",
    class: className,
    ...rest
  }: Props = $props();
</script>

<button
  type="button"
  {...rest}
  class={["dads-hamburger-menu-button", className]}
  command={action === "close" ? "close" : undefined}
>
  {#if action === "close"}
    <CloseIcon class="dads-hamburger-menu-button__icon" />
  {:else}
    <svg
      class="dads-hamburger-menu-button__icon"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M3 18V16H21V18H3ZM3 13V11H21V13H3ZM3 8V6H21V8H3Z" fill="currentcolor" />
    </svg>
  {/if}
  {label}
</button>
