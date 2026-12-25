<script lang="ts">
  import { onMount } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import Button from "./Button.svelte";
  import { formatDate, parseDate } from "./date.js";
  import { prepareCustomElements } from "./internal/custom-elements.js";

  interface CalendarElement extends HTMLElement {
    setSelectedDate(date: Date | null): void;
    setDisplayMonth(year: number, month: number): void;
  }

  interface Props extends Omit<HTMLAttributes<HTMLElement>, "children"> {
    /** 選んだ日付。YYYY-MM-DD。選んでいなければ空文字 */
    value?: string;
    /** 選べる最初の日。YYYY-MM-DD。maxと両方書く。書かなければ前後1年 */
    min?: string;
    /** 選べる最後の日。YYYY-MM-DD */
    max?: string;
  }

  let { value = $bindable(), min, max, class: className, ...rest }: Props = $props();

  prepareCustomElements();

  let element = $state<CalendarElement | null>(null);
  // calendar.js は min-date と max-date が付いた時点で中身を描き直す。
  // 中のボタンがそろう前に付くとエラーになるので、2つはこれがtrueになってから付ける
  let ready = $state(false);
  let shown = "";

  onMount(async () => {
    // カスタム要素の登録はブラウザでしかできない
    await import("lav-css/components/calendar.js");
    await import("lav-css/components/calendar-motion.js");
    ready = true;
  });

  $effect(() => {
    // minとmaxが変わると、カレンダーは今日の月に戻る。選んだ日付の月を開き直す
    const range = `${min}/${max}`;
    if (!ready || !element) return;
    const next = `${value ?? ""}/${range}`;
    if (next === shown) return;
    shown = next;
    const date = parseDate(value);
    element.setSelectedDate(date);
    if (date) element.setDisplayMonth(date.getFullYear(), date.getMonth());
  });

  function handleSelect({ detail }: CustomEvent<{ date: Date | null }>) {
    value = formatDate(detail.date);
    shown = `${value}/${min}/${max}`;
  }
</script>

<dads-calendar
  role="application"
  {...rest}
  bind:this={element}
  class={["dads-calendar", className]}
  min-date={ready ? min : undefined}
  max-date={ready ? max : undefined}
  ondate-selected={handleSelect}
>
  <!-- 年と月は calendar.js が入れる -->
  <!-- svelte-ignore a11y_missing_content -->
  <div class="dads-u-visually-hidden"><h2 data-js-calendar-heading aria-live="polite"></h2></div>
  <div class="dads-calendar__controls">
    <span class="dads-select">
      <span class="dads-select__control">
        <select class="dads-select__select" data-size="sm" aria-label="年" data-js-year-select></select>
        <svg class="dads-select__chevron" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 17L3 8L4 7L12 15L20 7L21 8L12 17Z" fill="currentcolor" />
        </svg>
      </span>
    </span>
    <div class="dads-calendar__navigation">
      <Button class="dads-calendar__nav-button" variant="outline" size="sm" data-js-prev-month-button>
        <svg width="16" height="16" viewBox="0 0 16 16" role="img" aria-label="前の月">
          <path d="m5.27 8 5.33-5.33-.93-.94L3.4 8l6.27 6.27.93-.94L5.27 8Z" fill="currentcolor" />
        </svg>
      </Button>
      <p class="dads-calendar__current-month" data-js-current-month></p>
      <Button class="dads-calendar__nav-button" variant="outline" size="sm" data-js-next-month-button>
        <svg width="16" height="16" viewBox="0 0 16 16" role="img" aria-label="次の月">
          <path d="m6 1.73-.93.94L10.4 8l-5.33 5.33.93.94L12.27 8 6 1.73Z" fill="currentcolor" />
        </svg>
      </Button>
    </div>
  </div>
  <table class="dads-calendar__table" role="grid" data-js-calendar-table>
    <thead>
      <tr>
        {#each ["日", "月", "火", "水", "木", "金", "土"] as day (day)}
          <th class="dads-calendar__header-cell" scope="col">{day}</th>
        {/each}
      </tr>
    </thead>
    <tbody data-js-calendar-tbody>
      <template data-js-cell-template>
        <td class="dads-calendar__data-cell" role="gridcell">
          <!-- 日付は calendar.js が入れる -->
          <!-- svelte-ignore a11y_consider_explicit_label -->
          <button class="dads-calendar__date" type="button" data-js-date-button></button>
        </td>
      </template>
    </tbody>
  </table>
  <div class="dads-calendar__footer">
    <Button variant="text" size="sm" data-js-delete-button>削除</Button>
    <Button variant="outline" size="sm" data-js-today-button>今日</Button>
  </div>
</dads-calendar>
