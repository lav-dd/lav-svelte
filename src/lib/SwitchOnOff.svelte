<script lang="ts">
  import type { HTMLButtonAttributes } from "svelte/elements";
  import { getFormControl, joinIds } from "./form-control.js";

  interface Props extends Omit<HTMLButtonAttributes, "type" | "value" | "role" | "children"> {
    checked?: boolean;
    /** nameを付けると、オンのときにフォームから送る値。初期値は on */
    value?: string;
    ref?: HTMLButtonElement | null;
  }

  let {
    checked = $bindable(),
    name,
    value = "on",
    ref = $bindable(),
    class: className,
    onclick,
    "aria-describedby": describedby,
    ...rest
  }: Props = $props();

  const control = getFormControl();

  const toggle: Props["onclick"] = (event) => {
    onclick?.(event);
    const { currentTarget: button } = event;
    if (event.defaultPrevented || button.getAttribute("aria-disabled") === "true") return;
    checked = !checked;
  };
</script>

<span class={["dads-switch-on-off", className]}>
  <button
    id={control?.id}
    {...rest}
    bind:this={ref}
    class="dads-switch-on-off__button"
    type="button"
    role="switch"
    aria-checked={Boolean(checked)}
    aria-describedby={joinIds(control?.describedby, describedby)}
    onclick={toggle}
  >
    <svg class="dads-switch-on-off__track" viewBox="0 0 56 36" width="56" height="36" aria-hidden="true">
      <rect class="dads-switch-on-off__rail" x="1" y="1" width="54" height="34" rx="17" stroke-width="2" />
      <g class="dads-switch-on-off__thumb">
        <circle cx="18" cy="18" r="12" fill="currentcolor" />
        <path class="dads-switch-on-off__icon" d="M16.4 22.3l-4.1-4.1 1.2-1.3 2.9 2.9 6-6.1 1.3 1.2z" />
      </g>
    </svg>
  </button>
  {#if name && checked}
    <input type="hidden" {name} {value} disabled={rest.disabled} />
  {/if}
</span>
