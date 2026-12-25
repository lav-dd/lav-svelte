<script lang="ts">
  import { onMount, untrack } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import Button from "./Button.svelte";
  import type { ComboboxGroup, ComboboxOption } from "./combobox-select.js";
  import { getFormControl, joinIds } from "./form-control.js";
  import { prepareCustomElements } from "./internal/custom-elements.js";

  interface ComboboxElement extends HTMLElement {
    name: string;
    setOptions(options: (ComboboxOption | ComboboxGroup)[]): void;
    formStateRestoreCallback(state: string | FormData): void;
  }

  type Props = {
    options: readonly (ComboboxOption | ComboboxGroup)[];
    size?: "lg" | "md" | "sm";
    placeholder?: string;
    /** 選択解除、並び替え、選択済みのみ表示の3つを、選択肢の上に付ける */
    controls?: boolean;
    name?: string;
    form?: string;
    required?: boolean;
    disabled?: boolean;
  } & (
    | {
        multiple?: false;
        /** 選んだ項目のvalue。選んでいなければ空文字 */
        value?: string;
      }
    | {
        multiple: true;
        /** 選んだ項目のvalueの配列 */
        value?: string[];
      }
  ) &
    Omit<HTMLAttributes<HTMLElement>, "children">;

  let {
    options,
    value = $bindable(),
    multiple = false,
    size = "md",
    placeholder = "選択してください",
    controls = false,
    name,
    required = false,
    disabled = false,
    id,
    class: className,
    onchange,
    "aria-label": label,
    "aria-labelledby": labelledby,
    "aria-describedby": describedby,
    "aria-invalid": invalid,
    ...rest
  }: Props = $props();

  prepareCustomElements();

  const control = getFormControl();
  // 元の選択欄にも、置き換わったあとのボタンにも付ける
  const aria = $derived({
    "aria-label": label,
    "aria-labelledby": labelledby,
    "aria-describedby": joinIds(control?.describedby, describedby),
    "aria-invalid": invalid ?? (control?.invalid || undefined),
  });

  let element = $state<ComboboxElement | null>(null);
  let ready = $state(false);

  onMount(async () => {
    // カスタム要素の登録はブラウザでしかできない
    await import("lav-css/components/combobox-select.js");
    ready = true;
  });

  const selected = $derived(
    new Set(Array.isArray(value) ? value : value === undefined || value === "" ? [] : [value]),
  );

  const withSelection = (option: ComboboxOption) => ({
    ...option,
    selected: selected.has(option.value),
  });

  $effect(() => {
    if (!ready || !element) return;
    const list = options;
    untrack(() =>
      element?.setOptions(
        list.map((entry) =>
          "group" in entry
            ? { ...entry, items: entry.items.map(withSelection) }
            : withSelection(entry),
        ),
      ),
    );
  });

  // 要素は選んだ値を返さないので、一覧の印から読む
  const readSelected = () =>
    [...element!.querySelectorAll<HTMLElement>('[data-js-listbox] > [aria-selected="true"]')].map(
      (option) => option.dataset.value ?? "",
    );

  $effect(() => {
    if (!ready || !element) return;
    const current = readSelected();
    if (current.length === selected.size && current.every((item) => selected.has(item))) return;
    // setOptions と違い、フォームをリセットしたときに戻る値を変えない
    if (multiple) {
      const state = new FormData();
      for (const item of selected) state.append(element.name, item);
      element.formStateRestoreCallback(state);
    } else {
      element.formStateRestoreCallback([...selected][0] ?? "");
    }
  });

  function send(values: string[]) {
    value = multiple ? values : (values[0] ?? "");
  }

  const handleChange: Props["onchange"] = (event) => {
    // 中の検索欄とチェックボックスのchangeも届くので、要素が出したものだけを使う
    if (event.target !== event.currentTarget) return;
    send(readSelected());
    onchange?.(event);
  };

  function handleReset(event: Event) {
    if (!element || element.closest("form") !== event.target) return;
    // resetイベントは、値が戻る前に届く
    setTimeout(() => {
      if (element) send(readSelected());
    });
  }
</script>

<svelte:document onreset={handleReset} />

{#snippet fallbackOption({ value: optionValue, label: optionLabel, disabled: off }: ComboboxOption)}
  <option value={optionValue} disabled={off} selected={selected.has(optionValue)}>{optionLabel}</option>
{/snippet}

<!-- combobox-select.js は、つながったときの形に合わせて動くので、形が変わったら作り直す -->
{#key `${multiple}/${controls}`}
  <dads-combobox-select
    {...rest}
    bind:this={element}
    class={["dads-combobox-select", className]}
    name={name ?? ""}
    required={required || undefined}
    disabled={disabled ? "" : undefined}
    data-label-placeholder={placeholder}
    onchange={handleChange}
  >
    <span class="dads-select" data-js-select>
      <span class="dads-select__control">
        <select
          {...aria}
          id={id ?? control?.id}
          class="dads-select__select"
          {name}
          {multiple}
          {required}
          {disabled}
          data-size={size}
          onchange={({ currentTarget }) =>
            send([...currentTarget.selectedOptions].map((option) => option.value))}
        >
          {#if !multiple}
            <option value="">{placeholder}</option>
          {/if}
          {#each options as entry, index (index)}
            {#if "group" in entry}
              <optgroup label={entry.group} disabled={entry.disabled}>
                {#each entry.items as item (item.value)}
                  {@render fallbackOption(item)}
                {/each}
              </optgroup>
            {:else}
              {@render fallbackOption(entry)}
            {/if}
          {/each}
        </select>
        <svg class="dads-select__chevron" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 17L3 8L4 7L12 15L20 7L21 8L12 17Z" fill="currentcolor" />
        </svg>
      </span>
    </span>
    <button
      {...aria}
      class="dads-combobox-select__trigger"
      type="button"
      data-size={size}
      data-js-trigger
      role="combobox"
      aria-haspopup="dialog"
      aria-expanded="false"
    >
      <span class="dads-combobox-select__opener" aria-hidden="true">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentcolor" aria-hidden="true">
          <path d="M12 17L3 8L4 7L12 15L20 7L21 8L12 17Z" />
        </svg>
      </span>
    </button>
    <div class="dads-combobox-select__picker" data-size={size} data-js-picker role="dialog" aria-label="選択" popover="auto">
      <span class="dads-u-visually-hidden" aria-live="polite" data-js-search-results-announcer></span>
      <div class="dads-combobox-select__search">
        <div class="dads-input-text">
          <span hidden data-js-search-label>検索</span>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentcolor" aria-hidden="true">
            <path d="m21 20.5-6-6a7.4 7.4 0 0 0 1.9-5A7.4 7.4 0 0 0 9.5 2 7.5 7.5 0 1 0 14 15.5l6 6 1-1ZM3.5 9.5a6 6 0 0 1 6-6 6 6 0 0 1 6 6 6 6 0 0 1-6 6 6 6 0 0 1-6-6Z" />
          </svg>
          <!-- aria-controls は combobox-select.js が付ける -->
          <!-- svelte-ignore a11y_role_has_required_aria_props -->
          <input
            class="dads-input-text__input"
            type="text"
            data-size={size}
            data-js-search-input
            role="combobox"
            aria-expanded="true"
            aria-autocomplete="list"
            autocomplete="off"
          />
        </div>
      </div>
      {#if controls}
        <div class="dads-combobox-select__controls">
          <Button variant="text" data-js-clear-button>選択解除</Button>
          <Button class="dads-combobox-select__sort-button" variant="text" data-js-sort-button data-sort="none">
            <svg class="dads-button__icon" width="24" height="24" viewBox="0 0 24 24" fill="none" role="img" aria-label="現在：なし">
              <path class="dads-combobox-select__sort-icon-none" d="M17 18.11L21.27 14L22 14.7L16.5 20L11 14.7L11.73 14L16 18.12V4H17V18.12ZM8 5.88L12.27 10L13 9.3L7.5 4L2 9.3L2.73 10L7 5.88V20H8V5.88Z" />
              <path class="dads-combobox-select__sort-icon-asc" d="M17 18.12L21.27 14L22 14.7L16.5 20L11 14.7L11.73 14L16 18.12V4H17V18.12ZM14 8.92L11.73 11L9 8.52V20H6V8.52L3.27 11L1 8.93L7.5 3L14 8.93Z" />
              <path class="dads-combobox-select__sort-icon-desc" d="M7 5.88L2.73 10L2 9.3L7.5 4L13 9.3L12.27 10L8 5.88V20H7V5.88ZM10 15.08L12.27 13L15 15.48V4H18V15.48L20.73 13L23 15.07L16.5 21L10 15.07Z" />
            </svg>
            並び替え
          </Button>
          <label class="dads-checkbox dads-combobox-select__selection-filter" data-size="sm">
            <span class="dads-checkbox__checkbox">
              <input class="dads-checkbox__input" type="checkbox" data-js-selection-filter />
            </span>
            <span class="dads-checkbox__label">選択済みのみ表示</span>
          </label>
        </div>
      {/if}
      <div class="dads-combobox-select__listbox" role="listbox" aria-label="候補" tabindex="0" data-js-listbox></div>
    </div>
    <template data-js-option-template>
      <div class="dads-combobox-select__option" role="option" aria-selected="false" tabindex="-1">
        <span class="dads-combobox-select__option-text">
          <span class="dads-combobox-select__option-label" data-slot="label"></span>
          <span class="dads-combobox-select__option-sub-label" data-slot="subLabel"></span>
        </span>
        <span class="dads-combobox-select__check-state" data-slot="checkState"></span>
      </div>
    </template>
    <template data-js-option-check-template>
      <span class="dads-combobox-select__option-check">
        <svg width="20" height="20" viewBox="0 0 14 14" fill="currentcolor" aria-hidden="true">
          <path d="M5.6 11.2L12.65 4.15L11.25 2.75L5.6 8.4L2.75 5.55L1.35 6.95L5.6 11.2Z" />
        </svg>
      </span>
    </template>
    <template data-js-group-child-icon-template>
      <svg class="dads-combobox-select__group-child-icon" width="12" height="26" viewBox="0 0 12 26" fill="none" stroke="currentcolor" stroke-width="1" aria-hidden="true">
        <path d="M1.5 0.5v14h10" />
      </svg>
    </template>
  </dads-combobox-select>
{/key}
