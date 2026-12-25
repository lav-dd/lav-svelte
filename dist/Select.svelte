<script lang="ts" generics="T">
  import type { Snippet } from "svelte";
  import type { HTMLSelectAttributes } from "svelte/elements";
  import { getFormControl, joinIds } from "./form-control.js";

  interface Props extends Omit<HTMLSelectAttributes, "size" | "multiple" | "value"> {
    value?: T;
    size?: "lg" | "md" | "sm";
    ref?: HTMLSelectElement | null;
    /** optionを並べる */
    children: Snippet;
  }

  let {
    value = $bindable(),
    size = "md",
    ref = $bindable(),
    class: className,
    "aria-describedby": describedby,
    children,
    ...rest
  }: Props = $props();

  const control = getFormControl();
</script>

<span class={["dads-select", className]}>
  <span class="dads-select__control">
    <select
      id={control?.id}
      aria-invalid={control?.invalid || undefined}
      {...rest}
      bind:this={ref}
      bind:value
      class="dads-select__select"
      data-size={size}
      aria-describedby={joinIds(control?.describedby, describedby)}
    >
      {@render children()}
    </select>
    <svg class="dads-select__chevron" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 17L3 8L4 7L12 15L20 7L21 8L12 17Z" fill="currentcolor" />
    </svg>
  </span>
</span>
