<script lang="ts" generics="Item extends { id: string; label: string }">
  import { tick, type Snippet } from "svelte";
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
    /**
     * タブの間を移るキー。arrowは管理画面などのアプリ、tabは読みもののページに向く。
     * tabでは、切り替えたあとパネルの見出しにフォーカスが移る
     */
    keys?: "arrow" | "tab";
    /** keysがtabのとき、パネルに入る見出しの段階。見出しは読み上げだけに使う */
    headingLevel?: 2 | 3 | 4 | 5 | 6;
    /** keysがarrowのとき、manualでは、矢印キーで移ったあとEnterかスペースで切り替える */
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
    keys = "arrow",
    headingLevel = 3,
    activation = "auto",
    onchange,
    panel,
    class: className,
    ...rest
  }: Props = $props();

  const id = $props.id();
  const buttons: HTMLButtonElement[] = $state([]);
  const headings: HTMLElement[] = $state([]);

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

  async function handleLinkClick(event: MouseEvent, to: number) {
    event.preventDefault();
    select(to);
    await tick();
    headings[to]?.focus();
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

{#snippet links()}
  <ul class="dads-tab__list" aria-label={label}>
    {#each tabs as tab, i (tab.id)}
      <li>
        <a
          class="dads-tab__tab"
          href="#{id}-panel-{tab.id}"
          aria-current={i === index ? "true" : undefined}
          onclick={(event) => handleLinkClick(event, i)}
        >
          <span>{tab.label}</span>
        </a>
      </li>
    {/each}
  </ul>
{/snippet}

{#snippet buttonList()}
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

{#snippet list()}
  {#if keys === "tab"}{@render links()}{:else}{@render buttonList()}{/if}
{/snippet}

<div {...rest} class={["dads-tab", className]} data-position={position}>
  {#if position !== "bottom"}{@render list()}{/if}
  <div class="dads-tab__panels">
    {#each tabs as tab, i (tab.id)}
      <div
        id="{id}-panel-{tab.id}"
        class="dads-tab__panel"
        {...keys === "arrow" && {
          role: "tabpanel",
          tabindex: 0,
          "aria-labelledby": `${id}-tab-${tab.id}`,
        }}
        hidden={i !== index}
      >
        {#if keys === "tab"}
          <svelte:element
            this={`h${headingLevel}`}
            bind:this={headings[i]}
            class="dads-u-visually-hidden"
            tabindex="-1"
          >
            {tab.label}
          </svelte:element>
        {/if}
        {@render panel(tab)}
      </div>
    {/each}
  </div>
  {#if position === "bottom"}{@render list()}{/if}
</div>
