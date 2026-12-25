<script lang="ts">
  import type { HTMLTextareaAttributes } from "svelte/elements";
  import { getFormControl, joinIds } from "./form-control.js";
  import TextareaCounter from "./TextareaCounter.svelte";

  interface Props extends HTMLTextareaAttributes {
    value?: string;
    /** 文字数の上限。入力した数を下に出す。超えても入力は止めず、フォームの送信を止める */
    max?: number;
    ref?: HTMLTextAreaElement | null;
  }

  let {
    value = $bindable(),
    max,
    ref = $bindable(),
    class: className,
    "aria-describedby": describedby,
    ...rest
  }: Props = $props();

  const control = getFormControl();
</script>

<span class={["dads-textarea", className]}>
  <textarea
    id={control?.id}
    rows={4}
    aria-invalid={control?.invalid || undefined}
    {...rest}
    bind:this={ref}
    bind:value
    class="dads-textarea__textarea"
    aria-describedby={joinIds(control?.describedby, describedby)}
  ></textarea>
  {#if max !== undefined}
    <TextareaCounter {value} {max} textarea={ref} />
  {/if}
</span>
