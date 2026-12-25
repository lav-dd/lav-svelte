<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLDialogAttributes } from "svelte/elements";
  import HamburgerMenuButton from "./HamburgerMenuButton.svelte";
  import Dialog from "./internal/Dialog.svelte";
  import { isLeaving } from "./internal/links.js";

  type Props = Omit<
    HTMLDialogAttributes,
    "title" | "open" | "onclose" | "oncancel" | "children"
  > & {
    /** 読み上げ用の見出し */
    heading?: string;
    /** 開いているか。bind:open で受け渡す */
    open?: boolean;
    /** 開く側 */
    placement?: "left" | "right";
    /** 閉じる動きが終わったあとに呼ぶ */
    onclose?: () => void;
    children: Snippet;
  };

  let {
    heading = "メニュー",
    open = $bindable(false),
    placement = "left",
    onclose,
    children,
    class: className,
    ...rest
  }: Props = $props();

  const id = $props.id();

  function closeOnLeave(node: HTMLElement) {
    const handle = (event: MouseEvent) => {
      if (isLeaving(event)) open = false;
    };
    node.addEventListener("click", handle);
    return () => node.removeEventListener("click", handle);
  }
</script>

<Dialog
  {...rest}
  bind:open
  {onclose}
  class={["dads-drawer", className]}
  data-placement={placement}
  aria-labelledby="{id}-heading"
>
  <h2 id="{id}-heading" class="dads-u-visually-hidden">{heading}</h2>
  <div class="dads-drawer__header">
    <HamburgerMenuButton action="close" onclick={() => (open = false)} />
  </div>
  <div class="dads-drawer__body" {@attach closeOnLeave}>
    {@render children()}
  </div>
</Dialog>
