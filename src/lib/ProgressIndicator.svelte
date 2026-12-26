<script lang="ts">
  import type { HTMLAttributes } from "svelte/elements";
  import { prepareCustomElements } from "./internal/custom-elements.js";
  type Props = Omit<HTMLAttributes<HTMLElement>, "title" | "children" | "onchange"> & {
    label?: string;
    /** 進み具合。0から100まで。書かなければ、同じ動きをくり返す */
    value?: number;
    /** 表示するか */
    active?: boolean;
    shape?: "circle" | "line";
    /** 文字を下に置くか、横に置くか、白い面に載せるか */
    variant?: "stacked" | "inlined" | "stacked-underlay";
    /** 始まりと終わりを、読み上げに伝えるか */
    announce?: boolean;
    /** 途中の読み上げの間隔（秒） */
    announceInterval?: number;
  };

  let {
    label = "読み込み中",
    value,
    active = true,
    shape = "circle",
    variant = "stacked",
    announce = false,
    announceInterval = 5,
    class: className,
    ...rest
  }: Props = $props();

  prepareCustomElements();

  const isSmall = $derived(variant === "inlined");
  const width = $derived(shape === "line" ? (isSmall ? 80 : 240) : isSmall ? 24 : 48);
  const height = $derived(shape === "line" ? 4 : width);
  const center = $derived(width / 2);
  const r = $derived(isSmall ? 8 : 22);
  const stroke = $derived(isSmall ? 3 : 4);

  $effect(() => {
    import("lav-css/components/progress-indicator.js");
  });
</script>

<dads-progress-indicator
  {...rest}
  class={["dads-progress-indicator", className]}
  data-type={variant}
  intent={announce ? "explicit" : "passive"}
  announce-interval={announceInterval}
  {value}
  active={active ? "" : undefined}
>
  <svg
    class="dads-progress-indicator__{shape === 'line' ? 'linear' : 'spinner'}"
    data-js-indicator
    {width}
    {height}
    viewBox="0 0 {width} {height}"
    stroke="currentcolor"
    fill="none"
    aria-hidden="true"
  >
    {#if shape === "line"}
      <line
        class="dads-progress-indicator__track"
        x1="0"
        y1="2"
        x2={width}
        y2="2"
        stroke-width="4"
      />
      <line
        class="dads-progress-indicator__bar"
        x1="0"
        y1="2"
        x2={width}
        y2="2"
        stroke-width="4"
        pathLength="100"
      />
      <line
        class="dads-progress-indicator__border"
        x1="0"
        y1="3.5"
        x2={width}
        y2="3.5"
        stroke-width="1"
      />
    {:else}
      <circle
        class="dads-progress-indicator__track"
        cx={center}
        cy={center}
        {r}
        stroke-width={stroke}
      />
      <g>
        <g>
          <circle
            class="dads-progress-indicator__bar"
            cx={center}
            cy={center}
            {r}
            stroke-width={stroke}
            pathLength="100"
          />
        </g>
      </g>
      <circle
        class="dads-progress-indicator__border"
        cx={center}
        cy={center}
        r={r + 1.5}
        stroke-width="1"
      />
    {/if}
  </svg>
  <span class="dads-progress-indicator__label" data-js-label>
    {label}<span class="dads-progress-indicator__percentage" data-js-percentage></span>
  </span>
</dads-progress-indicator>
