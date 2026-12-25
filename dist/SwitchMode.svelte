<script lang="ts" generics="T">
  import type { HTMLAttributes } from "svelte/elements";

  interface Option {
    value: T;
    label: string;
  }

  interface Props extends Omit<HTMLAttributes<HTMLSpanElement>, "children"> {
    /** 切り替える2つのモード */
    options: readonly [Option, Option];
    /** 選んでいるモード。書かなければ1つ目 */
    value?: T;
    disabled?: boolean;
  }

  let {
    options,
    value = $bindable(options[0].value),
    disabled = false,
    class: className,
    ...rest
  }: Props = $props();

  // どちらを押しても、もう一方に切り替わる。選んでいるほうを押したときも同じ
  const toggle = () => {
    value = options[0].value === value ? options[1].value : options[0].value;
  };
</script>

{#snippet option({ value: optionValue, label }: Option)}
  <button
    class="dads-switch-mode__option"
    type="button"
    role="switch"
    aria-checked={optionValue === value}
    {disabled}
    onclick={toggle}
  >
    <span class="dads-switch-mode__label">{label}</span>
  </button>
{/snippet}

<span {...rest} class={["dads-switch-mode", className]}>
  {@render option(options[0])}
  <svg class="dads-switch-mode__control" viewBox="0 0 60 28" width="60" height="28" aria-hidden="true">
    <rect class="dads-switch-mode__rail" x="7" y="7" width="46" height="14" rx="7" stroke-width="2" />
    <circle class="dads-switch-mode__thumb" cx="14" cy="14" r="13" stroke-width="2" />
  </svg>
  {@render option(options[1])}
</span>
