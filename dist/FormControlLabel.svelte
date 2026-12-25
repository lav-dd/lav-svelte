<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import { joinIds, setFormControl } from "./form-control.js";

  interface Props extends Omit<HTMLAttributes<HTMLElement>, "children"> {
    label: string;
    size?: "lg" | "md" | "sm";
    /** ラジオボタンや日付ピッカーなど、入力欄が2つ以上あるときに付ける */
    group?: boolean;
    /** 中の入力欄のid。書かなければ自動で決まる */
    for?: string;
    requirement?: "required" | "optional";
    /** 「編集不可」など、ラベルの横に出す状態 */
    status?: string;
    support?: string;
    /** エラーの文。入れると、中の入力欄もエラーの表示になる */
    error?: string;
    /** horizontalは、幅48rem以上でラベルを左に置く */
    direction?: "vertical" | "horizontal";
    children: Snippet;
  }

  let {
    label,
    size = "md",
    group = false,
    for: controlId,
    requirement,
    status,
    support,
    error,
    direction = "vertical",
    class: className,
    "aria-describedby": describedby,
    children,
    ...rest
  }: Props = $props();

  const uid = $props.id();
  const messageIds = $derived(joinIds(error && `${uid}-error`, support && `${uid}-support`));

  const inputId = $derived(controlId ?? `${uid}-control`);

  setFormControl({
    get id() {
      return group ? undefined : inputId;
    },
    get describedby() {
      return group ? undefined : messageIds;
    },
    get invalid() {
      return Boolean(error);
    },
    labelId: `${uid}-label`,
    name: `${uid}-name`,
  });
</script>

{#snippet labelContent()}
  {label}
  {#if requirement === "required"}
    <span class="dads-form-control-label__requirement" data-required="true">※必須</span>
  {:else if requirement === "optional"}
    <span class="dads-form-control-label__requirement">任意</span>
  {/if}
  {#if status}
    <span class="dads-form-control-label__status">{status}</span>
  {/if}
{/snippet}

<svelte:element
  this={group ? "fieldset" : "div"}
  {...rest}
  class={["dads-form-control-label", className]}
  data-size={size}
  data-direction={direction === "horizontal" ? "horizontal" : undefined}
  aria-describedby={group ? joinIds(messageIds, describedby) : describedby}
>
  {#if group}
    <legend class="dads-form-control-label__legend">
      <span id="{uid}-label" class="dads-form-control-label__label">{@render labelContent()}</span>
    </legend>
  {:else}
    <label id="{uid}-label" class="dads-form-control-label__label" for={inputId}>
      {@render labelContent()}
    </label>
  {/if}
  {#if support}
    <p id="{uid}-support" class="dads-form-control-label__support-text">{support}</p>
  {/if}
  <div class="dads-form-control-label__field">
    {@render children()}
    {#if error}
      <p id="{uid}-error" class="dads-form-control-label__error-text">{error}</p>
    {/if}
  </div>
</svelte:element>
