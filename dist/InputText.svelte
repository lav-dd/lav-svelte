<script lang="ts">
  import type { HTMLInputAttributes } from "svelte/elements";
  import { getFormControl, joinIds } from "./form-control.js";

  interface Props extends Omit<HTMLInputAttributes, "size"> {
    value?: string | number | null;
    size?: "lg" | "md" | "sm";
    ref?: HTMLInputElement | null;
  }

  let {
    value = $bindable(),
    size = "md",
    ref = $bindable(),
    class: className,
    "aria-describedby": describedby,
    ...rest
  }: Props = $props();

  const control = getFormControl();
</script>

<span class={["dads-input-text", className]}>
  <input
    id={control?.id}
    aria-invalid={control?.invalid || undefined}
    {...rest}
    bind:this={ref}
    bind:value
    class="dads-input-text__input"
    data-size={size}
    aria-describedby={joinIds(control?.describedby, describedby)}
  />
</span>
