<script lang="ts" generics="Item extends { id: string; label: string }">
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";

  type Props = Omit<HTMLAttributes<HTMLElement>, "title" | "children" | "onchange"> & {
    /** タブ全体の名前。読み上げに使う */
    label: string;
    /** 並べるタブ。id はこの中で重ならない値にする */
    tabs: Item[];
    /** 選んでいるタブの id。bind:selected で受け渡す。書かなければ最初のタブ */
    selected?: string;
    /** タブの位置 */
    position?: "top" | "bottom" | "left" | "right";
    /** manualでは、矢印キーで移ったあとEnterかスペースで切り替える */
    activation?: "auto" | "manual";
    /** 切り替えたあとに呼ぶ */
    onchange?: (id: string) => void;
    /** パネルの中身。タブごとに呼ばれる */
    panel: Snippet<[Item]>;
  };

  let {
    label,
    tabs,
    selected = $bindable(),
    position = "top",
    activation = "auto",
    onchange,
    panel,
    class: className,
    ...rest
  }: Props = $props();

  const id = $props.id();
  const buttons: HTMLButtonElement[] = $state([]);

  // 選んでいたタブがなくなったときは、最初のタブを開く
  const index = $derived(
    Math.max(
      tabs.findIndex((tab) => tab.id === selected),
      0,
    ),
  );

  $effect(() => {
    import("lav-css/components/tab-motion.js");
  });

  function select(to: number) {
    if (to === index) return;
    selected = tabs[to].id;
    onchange?.(tabs[to].id);
  }

  function handleKeydown(event: KeyboardEvent, from: number) {
    const last = tabs.length - 1;
    const to = {
      ArrowLeft: from === 0 ? last : from - 1,
      ArrowUp: from === 0 ? last : from - 1,
      ArrowRight: from === last ? 0 : from + 1,
      ArrowDown: from === last ? 0 : from + 1,
      Home: 0,
      End: last,
    }[event.key];
    if (to === undefined) return;
    event.preventDefault();
    buttons[to]?.focus();
    if (activation === "auto") select(to);
  }
</script>

{#snippet list()}
  <div class="dads-tab__list" role="tablist" aria-label={label}>
    {#each tabs as tab, i (tab.id)}
      <button
        bind:this={buttons[i]}
        id="{id}-tab-{tab.id}"
        class="dads-tab__tab"
        type="button"
        role="tab"
        aria-selected={i === index}
        aria-controls="{id}-panel-{tab.id}"
        tabindex={i === index ? 0 : -1}
        onclick={() => select(i)}
        onkeydown={(event) => handleKeydown(event, i)}
      >
        <span>{tab.label}</span>
      </button>
    {/each}
  </div>
{/snippet}

<div {...rest} class={["dads-tab", className]} data-position={position}>
  {#if position !== "bottom"}{@render list()}{/if}
  <div class="dads-tab__panels">
    {#each tabs as tab, i (tab.id)}
      <div
        id="{id}-panel-{tab.id}"
        class="dads-tab__panel"
        role="tabpanel"
        tabindex="0"
        aria-labelledby="{id}-tab-{tab.id}"
        hidden={i !== index}
      >
        {@render panel(tab)}
      </div>
    {/each}
  </div>
  {#if position === "bottom"}{@render list()}{/if}
</div>
