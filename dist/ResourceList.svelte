<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";

  interface Props extends HTMLAttributes<HTMLDivElement> {
    heading: string;
    headingLevel?: 2 | 3 | 4 | 5 | 6;
    appearance?: "list" | "frame";
    href?: string;
    /** checkboxはchecked、radioはgroupで選んだ値を受け取る */
    select?: "checkbox" | "radio";
    checked?: boolean;
    group?: unknown;
    name?: string;
    value?: unknown;
    disabled?: boolean;
    /** 行全体を押せるようにする。falseにすると、押せるのは見出しだけになる */
    whole?: boolean;
    /** 見出しの上の小さい文字 */
    label?: string;
    /** 見出しの下の補足 */
    support?: string;
    /** 右端の補足 */
    sub?: string;
    icon?: Snippet;
    /** 行の右に置くボタン。buttonに dads-resource-list__action-button を付ける */
    action?: Snippet;
  }

  let {
    heading,
    headingLevel = 3,
    appearance = "frame",
    href,
    select,
    checked = $bindable(false),
    group = $bindable(),
    name,
    value,
    disabled = false,
    whole = true,
    label,
    support,
    sub,
    icon,
    action,
    class: className,
    ...rest
  }: Props = $props();

  const id = $props.id();
  const wholeLink = $derived(href !== undefined && whole && !select);
</script>

<div
  {...rest}
  class={["dads-resource-list", className]}
  data-style={appearance}
  data-interaction={select && whole ? "whole" : undefined}
>
  <svelte:element this={wholeLink ? "a" : "div"} class="dads-resource-list__body" href={wholeLink ? href : undefined}>
    {#if select === "checkbox"}
      <span class="dads-checkbox" data-size="md">
        <span class="dads-checkbox__checkbox">
          <input id="{id}-input" class="dads-checkbox__input" type="checkbox" {name} {value} {disabled} bind:checked />
        </span>
      </span>
    {:else if select === "radio"}
      <span class="dads-radio" data-size="md">
        <span class="dads-radio__radio">
          <input id="{id}-input" class="dads-radio__input" type="radio" {name} {value} {disabled} bind:group />
        </span>
      </span>
    {/if}
    {@render icon?.()}
    <div class="dads-resource-list__contents">
      <svelte:element this={`h${headingLevel}`} class="dads-resource-list__title">
        {#if select}
          <label for="{id}-input">{heading}</label>
        {:else if href !== undefined && !whole}
          <a {href}>{heading}</a>
        {:else}
          {heading}
        {/if}
      </svelte:element>
      {#if label}
        <div class="dads-resource-list__label"><p>{label}</p></div>
      {/if}
      {#if support}
        <div class="dads-resource-list__support"><p>{support}</p></div>
      {/if}
    </div>
    {#if sub}
      <div class="dads-resource-list__sub"><p>{sub}</p></div>
    {/if}
  </svelte:element>
  {#if action}
    <div class="dads-resource-list__action">
      {@render action()}
    </div>
  {/if}
</div>
