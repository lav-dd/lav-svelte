<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLInputAttributes } from "svelte/elements";
  import Button from "./Button.svelte";

  interface Props extends Omit<HTMLInputAttributes, "size" | "type" | "value" | "children"> {
    value?: string;
    size?: "lg" | "md" | "sm";
    /** 読み上げに使う、入力欄の名前 */
    label?: string;
    buttonLabel?: string;
    /** 検索対象の選択肢。入れると、入力欄の左に選択欄が付く */
    scopes?: readonly { value: string; label: string }[];
    scope?: string;
    scopeLabel?: string;
    scopeName?: string;
    /** 詳細検索の中身。検索ボタンは自動で付く */
    detail?: Snippet;
    detailLabel?: string;
    detailOpen?: boolean;
    ref?: HTMLInputElement | null;
  }

  let {
    value = $bindable(),
    size = "lg",
    label = "検索",
    buttonLabel = "検索",
    scopes,
    scope = $bindable(scopes?.[0]?.value),
    scopeLabel = "検索対象",
    scopeName,
    detail,
    detailLabel = "詳細検索",
    detailOpen = $bindable(false),
    ref = $bindable(),
    class: className,
    ...rest
  }: Props = $props();
</script>

{#snippet submit()}
  <Button type="submit" {size}>{buttonLabel}</Button>
{/snippet}

<div class={["dads-search-box", className]} data-size={size}>
  <div class="dads-search-box__fields">
    {#if scopes}
      <label class="dads-search-box__select">
        <span>{scopeLabel}</span>
        <select name={scopeName} autocomplete="off" disabled={rest.disabled} bind:value={scope}>
          {#each scopes as option (option.value)}
            <option value={option.value}>{option.label}</option>
          {/each}
        </select>
        <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 17L3 8L4 7L12 15L20 7L21 8L12 17Z" fill="currentcolor" />
        </svg>
      </label>
    {/if}
    <label class="dads-search-box__input">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentcolor" aria-hidden="true">
        <path d="m21 20.5-6-6a7.4 7.4 0 0 0 1.9-5A7.4 7.4 0 0 0 9.5 2 7.5 7.5 0 1 0 14 15.5l6 6 1-1ZM3.5 9.5a6 6 0 0 1 6-6 6 6 0 0 1 6 6 6 6 0 0 1-6 6 6 6 0 0 1-6-6Z" />
      </svg>
      <span class="dads-u-visually-hidden">{label}</span>
      <input autocomplete="off" {...rest} bind:this={ref} bind:value type="search" />
    </label>
  </div>
  {#if detail}
    <details class="dads-search-box__detail dads-disclosure" bind:open={detailOpen}>
      <summary class="dads-disclosure__summary">
        <svg class="dads-disclosure__icon" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="11" fill="currentcolor" />
          <circle class="dads-disclosure__icon-circle" cx="12" cy="12" r="8" fill="currentcolor" />
          <path class="dads-disclosure__icon-triangle" d="M17 10H7L12 15L17 10Z" fill="Canvas" />
        </svg>
        {detailLabel}
      </summary>
      <div class="dads-disclosure__content">
        {@render detail()}
        <div class="dads-search-box__detail-actions" style="margin-top: 1.5rem">
          {@render submit()}
        </div>
      </div>
    </details>
  {/if}
  {@render submit()}
</div>
