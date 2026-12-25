<script lang="ts">
  import { tick } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";

  type Props = Omit<HTMLAttributes<HTMLElement>, "title" | "children" | "onchange"> & {
    /** 全部のページ数 */
    total: number;
    /** 今のページ。1から数える。bind:page で受け渡す */
    page?: number;
    /** arrowは矢印だけ、ほかは文字付き */
    variant?: "arrow" | "text" | "outline";
    size?: "lg" | "md" | "sm" | "xs";
    /** ナビゲーションの名前。読み上げに使う */
    label?: string;
    /** ページを移ったあとに呼ぶ */
    onchange?: (page: number) => void;
  };

  let {
    total,
    page = $bindable(1),
    variant = "arrow",
    size = "lg",
    label = "ページ",
    onchange,
    class: className,
    ...rest
  }: Props = $props();

  let nav: HTMLElement;

  const controls = {
    prev: { step: -1, label: "前のページ", path: "m7.9 12 8-8-1.4-1.4L5.1 12l9.4 9.4 1.4-1.4z" },
    next: { step: 1, label: "次のページ", path: "M9 2.6 7.6 4l8 8-8 8L9 21.4l9.4-9.4z" },
  };

  $effect(() => {
    import("lav-css/components/page-navigation-motion.js");
  });

  async function go(step: number) {
    page += step;
    onchange?.(page);
    await tick();
    // 端のページでは押したボタンがなくなるので、残ったほうへフォーカスを移す
    if (!nav.contains(document.activeElement)) nav.querySelector("button")?.focus();
  }
</script>

{#snippet control(name: "prev" | "next")}
  {#snippet icon()}
    <svg
      class={variant === "arrow" ? undefined : "dads-button__icon"}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d={controls[name].path} fill="currentcolor" />
    </svg>
  {/snippet}
  <button
    class={variant === "arrow" ? "dads-page-navigation__arrow-button" : "dads-button"}
    type="button"
    data-type={variant === "arrow" ? undefined : variant}
    data-size={size}
    data-control={name}
    onclick={() => go(controls[name].step)}
  >
    {#if variant === "arrow"}
      {@render icon()}
      <span class="dads-u-visually-hidden">{controls[name].label}</span>
    {:else if name === "prev"}
      {@render icon()}
      {controls[name].label}
    {:else}
      {controls[name].label}
      {@render icon()}
    {/if}
  </button>
{/snippet}

<nav {...rest} bind:this={nav} class={["dads-page-navigation", className]} aria-label={label}>
  {#if page > 1}{@render control("prev")}{/if}
  <span class="dads-page-navigation__counter">{page} / {total}</span>
  {#if page < total}{@render control("next")}{/if}
</nav>
