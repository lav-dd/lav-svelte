<script lang="ts">
  import type { HTMLAttributes } from "svelte/elements";
  import MenuOpener, { type MenuOpenerProps } from "./internal/MenuOpener.svelte";
  import { prepareCustomElements } from "./internal/custom-elements.js";

  type Props = Omit<HTMLAttributes<HTMLElement>, "title" | "children" | "onchange"> &
    Partial<MenuOpenerProps> & {
      /** 選べる言語。label はその言語での呼び名、href はその言語のページ */
      languages: { lang: string; label: string; href: string }[];
      /** 今の言語。languages の lang と同じ値 */
      current: string;
    };

  let {
    languages,
    current,
    label = "Language",
    size = "sm",
    appearance = "text",
    textWeight = "normal",
    class: className,
    ...rest
  }: Props = $props();

  prepareCustomElements();

  const id = $props.id();

  $effect(() => {
    import("lav-css/components/language-selector.js");
    import("lav-css/components/menu-list-box-motion.js");
  });
</script>

{#snippet globe()}
  <svg
    class="dads-menu-list-box__opener-icon"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="currentcolor"
    aria-hidden="true"
  >
    <path
      d="M12 21.5A9.5 9.5 0 0 1 2.5 12c0-5.2 4.3-9.5 9.5-9.5s9.6 4.3 9.5 9.5c0 5.2-4.3 9.5-9.5 9.5Zm0-1.5c1-1.3 1.7-2.8 2.1-4.3H10c.4 1.5 1 3 2.1 4.3Zm-2-.3c-.8-1.2-1.4-2.6-1.7-4H5c1 2 3 3.5 5.2 4Zm4 0c2.2-.5 4-2 5-4h-3.3c-.4 1.4-1 2.8-1.8 4Zm-9.7-5.5H8a13 13 0 0 1 0-4.4H4.3a8 8 0 0 0 0 4.4Zm5.2 0h5c.2-1.5.2-3 0-4.4h-5c-.2 1.5-.2 3 0 4.4Zm6.5 0h3.7a8 8 0 0 0 0-4.4H16c.2 1.5.2 3 0 4.4Zm-.3-5.9H19c-1-2-3-3.5-5.2-4 .8 1.2 1.4 2.6 1.8 4Zm-5.8 0H14A12 12 0 0 0 12 4a12 12 0 0 0-2.1 4.3Zm-5 0h3.4c.4-1.4 1-2.8 1.8-4-2.3.5-4.1 2-5.2 4Z"
    />
  </svg>
{/snippet}

<dads-language-selector {...rest} class={["dads-language-selector", className]}>
  <div class="dads-menu-list-box">
    <MenuOpener {label} {size} {appearance} {textWeight} icon={globe} aria-controls="{id}-popup" />
    <div id="{id}-popup" class="dads-menu-list-box__popup" data-js-popup hidden>
      <div class="dads-menu-list">
        <ul class="dads-menu-list__list" data-js-menu>
          {#each languages as language (language.lang)}
            <li>
              <a
                class="dads-menu-list__item"
                data-js-menu-item
                href={language.href}
                lang={language.lang}
                hreflang={language.lang}
                data-type="box"
                data-size="regular"
                data-current={language.lang === current ? "" : undefined}
                aria-current={language.lang === current ? "true" : undefined}
              >
                <svg
                  class="dads-menu-list__front-icon dads-language-selector__check"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="currentcolor"
                  aria-hidden="true"
                >
                  <path d="m10.6 16.6-4.3-4.3L7.7 11l2.9 2.9 5.7-5.6 1.3 1.4z" />
                </svg>
                <span class="dads-menu-list__label">{language.label}</span>
              </a>
            </li>
          {/each}
        </ul>
      </div>
    </div>
  </div>
</dads-language-selector>
