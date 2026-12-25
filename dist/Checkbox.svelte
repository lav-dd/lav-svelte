<script lang="ts" generics="T">
  import type { Snippet } from "svelte";
  import type { HTMLInputAttributes } from "svelte/elements";
  import { getFormControl } from "./form-control.js";

  interface Props extends Omit<HTMLInputAttributes, "size" | "type" | "value" | "children"> {
    checked?: boolean;
    /** 選んだ項目のvalueの配列。同じ配列を渡したチェックボックスが、1つのグループになる */
    group?: T[];
    value?: T;
    indeterminate?: boolean;
    size?: "lg" | "md" | "sm";
    ref?: HTMLInputElement | null;
    /** ラベル。書かないときは aria-label を付ける */
    children?: Snippet;
  }

  let {
    checked = $bindable(),
    group = $bindable(),
    value,
    indeterminate = $bindable(false),
    size = "md",
    ref = $bindable(),
    class: className,
    children,
    ...rest
  }: Props = $props();

  const control = getFormControl();

  const isChecked = () => (group ? group.includes(value as T) : Boolean(checked));
  const setChecked = (next: boolean) => {
    if (!group) checked = next;
    else if (!next) group = group.filter((item) => item !== value);
    else if (!group.includes(value as T)) group = [...group, value as T];
  };
</script>

<label class={["dads-checkbox", className]} data-size={size}>
  <span class="dads-checkbox__checkbox">
    <input
      aria-invalid={control?.invalid || undefined}
      {...rest}
      bind:this={ref}
      bind:checked={isChecked, setChecked}
      bind:indeterminate
      {value}
      class="dads-checkbox__input"
      type="checkbox"
    />
  </span>
  {#if children}
    <span class="dads-checkbox__label">{@render children()}</span>
  {/if}
</label>
