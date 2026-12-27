<script lang="ts" module>
  const info =
    '<circle cx="12" cy="12" r="10" fill="currentcolor"/><circle cx="12" cy="8" r="1" fill="Canvas"/><path d="M11 11h2v6h-2z" fill="Canvas"/>';
  const icons = {
    success: [
      "成功",
      '<circle cx="12" cy="12" r="10" fill="currentcolor"/><path d="m17.6 9.6-7 7-4.3-4.3L7.7 11l2.9 2.9 5.7-5.6 1.3 1.4Z" fill="Canvas"/>',
    ],
    error: [
      "エラー",
      '<path d="M8.25 21 3 15.75v-7.5L8.25 3h7.5L21 8.25v7.5L15.75 21h-7.5Z" fill="currentcolor"/><path d="m12 13.4-2.85 2.85-1.4-1.4L10.6 12 7.75 9.15l1.4-1.4L12 10.6l2.85-2.85 1.4 1.4L13.4 12l2.85 2.85-1.4 1.4L12 13.4Z" fill="Canvas"/>',
    ],
    warning: [
      "警告",
      '<path d="M1 21 12 2l11 19H1Z" fill="currentcolor"/><path d="M13 15h-2v-5h2v5Z" fill="Canvas"/><circle cx="12" cy="17" r="1" fill="Canvas"/>',
    ],
    "info-1": ["インフォメーション", info],
    "info-2": ["インフォメーション", info],
  };
</script>

<script lang="ts">
  import { untrack, type Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import CompactCloseIcon from "./internal/CompactCloseIcon.svelte";
  import { watch } from "./internal/mirror.js";

  type Props = Omit<HTMLAttributes<HTMLElement>, "title" | "children" | "onchange" | "hidden"> & {
    heading: string;
    /** 種類。info-1は紫、info-2は灰色 */
    variant?: keyof typeof icons;
    /** color-chipは左に帯が付く */
    appearance?: "standard" | "color-chip";
    /** 見出しの段階 */
    headingLevel?: 2 | 3 | 4 | 5 | 6;
    /** 出しているか。bind:open で受け渡す */
    open?: boolean;
    /** 「閉じる」を出すか。幅48rem未満では、アイコンだけのボタンになる */
    closeButton?: boolean;
    /** 閉じる動きが終わったあとに呼ぶ */
    onclose?: () => void;
    /** 本文 */
    children?: Snippet;
    /** 下に並べるボタン */
    actions?: Snippet;
  };

  let {
    heading,
    variant = "info-1",
    appearance = "standard",
    headingLevel = 2,
    open = $bindable(true),
    closeButton = true,
    onclose,
    children,
    actions,
    class: className,
    ...rest
  }: Props = $props();

  const id = $props.id();

  // hidden は notification-banner.js が書き換えるので、ここでは最初の値だけを書く
  const initial = untrack(() => open);

  /** 「閉じる」を押したときは notification-banner.js が閉じ、その結果を open に写す */
  function toggle(banner: HTMLElement) {
    const script = import("lav-css/components/notification-banner.js");

    let isRequested = false;

    $effect(() => {
      if (open) banner.hidden = false;
      else if (!banner.hidden) {
        isRequested = true;
        script.then(({ closeNotificationBanner }) => closeNotificationBanner(banner));
      }
    });

    return watch(banner, { attributeFilter: ["hidden"] }, () => {
      if (!banner.hidden) return;
      // 閉じる動きの途中で open が true に戻ったときは、出し直す
      const isReopened = isRequested && open;
      isRequested = false;
      if (isReopened) {
        banner.hidden = false;
        return;
      }
      open = false;
      onclose?.();
    });
  }
</script>

<div
  {...rest}
  class={["dads-notification-banner", className]}
  data-style={appearance}
  data-type={variant}
  hidden={!initial}
  {@attach toggle}
>
  <svelte:element this={`h${headingLevel}`} class="dads-notification-banner__heading">
    <svg
      class="dads-notification-banner__icon"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      role="img"
      aria-label={icons[variant][0]}
    >
      {@html icons[variant][1]}
    </svg>
    <span class="dads-notification-banner__heading-text">{heading}</span>
  </svelte:element>
  {#if closeButton}
    <button class="dads-notification-banner__close" type="button" aria-labelledby="{id}-close">
      <svg
        class="dads-notification-banner__close-icon"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          d="m6.4 18.6-1-1 5.5-5.6-5.6-5.6 1.1-1 5.6 5.5 5.6-5.6 1 1.1L13 12l5.6 5.6-1 1L12 13l-5.6 5.6Z"
          fill="currentcolor"
        />
      </svg>
      <span id="{id}-close" class="dads-notification-banner__close-label">閉じる</span>
    </button>
    <!-- 幅に合わせて、lav-cssがどちらか片方だけを出す -->
    <button class="dads-notification-banner__mobile-close" type="button">
      <CompactCloseIcon class="dads-notification-banner__mobile-close-icon" />
    </button>
  {/if}
  {#if children}
    <div class="dads-notification-banner__body">{@render children()}</div>
  {/if}
  {#if actions}
    <div class="dads-notification-banner__actions">{@render actions()}</div>
  {/if}
</div>
