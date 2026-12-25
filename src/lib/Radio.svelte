<script lang="ts" generics="T">
  import type { Snippet } from "svelte";
  import type { HTMLInputAttributes } from "svelte/elements";
  import { getFormControl } from "./form-control.js";

  interface Props
    extends Omit<HTMLInputAttributes, "size" | "type" | "value" | "checked" | "children"> {
    /** 選んだ項目のvalue。同じ変数を渡したラジオボタンが、1つのグループになる */
    group?: T;
    value: T;
    size?: "lg" | "md" | "sm";
    ref?: HTMLInputElement | null;
    /** ラベル。書かないときは aria-label を付ける */
    children?: Snippet;
  }

  let {
    group = $bindable(),
    value,
    size = "md",
    ref = $bindable(),
    class: className,
    children,
    ...rest
  }: Props = $props();

  const control = getFormControl();
</script>

<label class={["dads-radio", className]} data-size={size}>
  <span class="dads-radio__radio">
    <!-- lav-cssのエラーの見た目は aria-invalid で付く -->
    <!-- svelte-ignore a11y_role_supports_aria_props_implicit -->
    <input
      name={control?.name}
      aria-invalid={control?.invalid || undefined}
      {...rest}
      bind:this={ref}
      bind:group
      {value}
      class="dads-radio__input"
      type="radio"
    />
  </span>
  {#if children}
    <span class="dads-radio__label">{@render children()}</span>
  {/if}
</label>
