<script lang="ts">
  import { onMount } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import Calendar from "./Calendar.svelte";
  import { formatDate, parseDate } from "./date.js";
  import { getFormControl, joinIds } from "./form-control.js";
  import { prepareCustomElements } from "./internal/custom-elements.js";

  interface Props extends Omit<HTMLAttributes<HTMLElement>, "children"> {
    /** 日付。YYYY-MM-DD。年月日がそろっていないときや、ない日付のときは空文字 */
    value?: string;
    /** 何か入力されているのに、日付として正しくない。読み取り用 */
    invalid?: boolean;
    /** consolidatedは年月日を1つの枠にまとめ、separatedは3つに分ける */
    variant?: "consolidated" | "separated";
    size?: "lg" | "md" | "sm";
    /** カレンダーから選ぶボタンを付ける */
    calendar?: boolean;
    /** カレンダーで選べる最初の日。YYYY-MM-DD。maxと両方書く。書かなければ前後1年 */
    min?: string;
    /** カレンダーで選べる最後の日。YYYY-MM-DD */
    max?: string;
    /** 付けると、フォームからvalueを送る */
    name?: string;
    disabled?: boolean;
    readonly?: boolean;
  }

  let {
    value = $bindable(),
    invalid = $bindable(),
    variant = "consolidated",
    size = "md",
    calendar = true,
    min,
    max,
    name,
    disabled = false,
    readonly = false,
    class: className,
    "aria-describedby": describedby,
    "aria-invalid": ariaInvalid,
    ...rest
  }: Props = $props();

  prepareCustomElements();

  const control = getFormControl();
  const hasError = $derived(control?.invalid || ariaInvalid === true || ariaInvalid === "true");
  const part = $derived(variant === "separated" ? "separated-" : "");

  const split = (text: string | undefined): [string, string, string] => {
    const [year = "", month = "", day = ""] = text && parseDate(text) ? text.split("-") : [];
    return [year, month, day];
  };

  let parts = $state(split(value));
  // 入力欄から出した値。外から変わった値と見分ける
  let sent = value;

  $effect.pre(() => {
    if (value === sent) return;
    sent = value;
    parts = split(value);
    invalid = false;
  });

  onMount(async () => {
    await import("lav-css/components/date-picker.js");
    await import("lav-css/components/date-picker-motion.js");
  });

  function update(index: number, text: string) {
    parts[index] = text;
    send();
  }

  function send() {
    const date = parseDate(parts.map((text) => text.trim()).join("-"));
    sent = formatDate(date);
    value = sent;
    invalid = !date && parts.some((text) => text.trim() !== "");
  }

  function handleSelect({ detail }: CustomEvent<{ date: Date | null }>) {
    parts = split(formatDate(detail.date));
    send();
  }

  const fields = [
    { name: "year", label: "年", hook: { "data-js-year-input": "" } },
    { name: "month", label: "月", hook: { "data-js-month-input": "" } },
    { name: "day", label: "日", hook: { "data-js-day-input": "" } },
  ];
</script>

<!-- date-picker.js は、つながったときの形に合わせて動くので、形が変わったら作り直す -->
{#key `${variant}/${calendar}`}
  <dads-date-picker
    {...rest}
    class={["dads-date-picker", className]}
    data-type={variant}
    ondate-selected={handleSelect}
  >
    <div class="dads-date-picker__controls" data-size={size}>
      <div
        class="dads-date-picker__{part}inputs"
        data-error={hasError ? "" : undefined}
        data-disabled={disabled ? "" : undefined}
        data-readonly={readonly ? "" : undefined}
      >
        {#each fields as field, index (field.name)}
          <label class="dads-date-picker__{part}{field.name}">
            <span class="dads-date-picker__{part}label">{field.label}</span>
            <input
              {...field.hook}
              class="dads-date-picker__{part}input"
              type="text"
              inputmode="numeric"
              pattern="[0-9]+"
              autocomplete="off"
              bind:value={() => parts[index], (text) => update(index, text)}
              {disabled}
              {readonly}
              aria-invalid={hasError || undefined}
              aria-describedby={joinIds(control?.describedby, describedby)}
            />
          </label>
        {/each}
      </div>
      {#if calendar}
        <!-- 名前は中のアイコンの aria-label で付く -->
        <!-- svelte-ignore a11y_consider_explicit_label -->
        <button
          class="dads-date-picker__calendar-button"
          type="button"
          aria-haspopup="dialog"
          aria-expanded="false"
          disabled={disabled || readonly}
          data-js-calendar-button
        >
          <svg class="dads-date-picker__calendar-icon" width="24" height="24" viewBox="0 0 24 24" role="img" aria-label="カレンダー">
            <rect x="5" y="10" width="14" height="10" fill="Canvas" />
            <path d="M9 16.5C7.62 16.5 6.5 15.38 6.5 14C6.5 12.62 7.62 11.5 9 11.5C10.38 11.5 11.5 12.62 11.5 14C11.5 15.38 10.38 16.5 9 16.5ZM5 22C3.9 22 3 21.09 3 20V6C3 4.91 3.91 4 5 4H6V2H8V4H16V2H18V4H19C20.09 4 21 4.91 21 6V20C21 21.09 20.09 22 19 22H5ZM5 20H19V10H5V20Z" fill="currentcolor" />
          </svg>
          <svg class="dads-date-picker__calendar-chevron" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 17.1L3 8L4 7L12 15L20 7L21 8L12 17.1Z" fill="currentcolor" />
          </svg>
        </button>
        <div
          class="dads-date-picker__calendar-popover"
          role="dialog"
          aria-label="カレンダー"
          aria-modal="true"
          data-js-calendar-popover
          style="display: none;"
        >
          <div class="dads-date-picker__backdrop" data-js-backdrop></div>
          <Calendar {min} {max} data-js-calendar />
        </div>
      {/if}
    </div>
    {#if name}
      <input type="hidden" {name} {value} {disabled} />
    {/if}
  </dads-date-picker>
{/key}
