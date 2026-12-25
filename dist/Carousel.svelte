<script lang="ts" module>
  export type CarouselSlide = {
    src: string;
    /** 画像の説明 */
    alt: string;
    /** 画像の本来の大きさ。縦横比は全部の画像で揃える */
    width: number;
    height: number;
    /** 押したときに開くページ */
    href?: string;
  };
</script>

<script lang="ts">
  import type { HTMLAttributes } from "svelte/elements";
  import { watch } from "./internal/mirror.js";
  import { prepareCustomElements } from "./internal/custom-elements.js";

  type Props = Omit<HTMLAttributes<HTMLElement>, "title" | "children" | "onchange"> & {
    /** 上に出す見出し */
    heading?: string;
    /** 見出しを出さないときの名前。読み上げに使う */
    label?: string;
    slides: CarouselSlide[];
    /** 今の画像の番号。0から数える。bind:index で受け渡す */
    index?: number;
  };

  let { label, heading, slides, index = $bindable(0), class: className, ...rest }: Props = $props();

  prepareCustomElements();

  const id = $props.id();

  /** 画像の入れ替えは carousel.js が行い、今の番号を index に写す */
  function control(carousel: HTMLElement) {
    const number = carousel.querySelector("[data-js-current-number]")!;
    const current = () => Number(number.textContent) - 1;
    const script = Promise.all([
      import("lav-css/components/carousel.js"),
      import("lav-css/components/carousel-motion.js"),
    ]);

    $effect(() => {
      const next = index;
      script.then(() => {
        if (carousel.isConnected && next !== current()) {
          (carousel as HTMLElement & { goTo(index: number): void }).goTo(next);
        }
      });
    });

    return watch(number, { childList: true }, () => {
      index = current();
    });
  }
</script>

{#snippet image(slide: CarouselSlide, alt = "")}
  <img src={slide.src} width={slide.width} height={slide.height} {alt} />
{/snippet}

{#if slides.length === 1}
  <div {...rest} class={["dads-carousel-single", className]}>
    <svelte:element
      this={slides[0].href ? "a" : "div"}
      class="dads-carousel-single__link"
      href={slides[0].href}
    >
      <img
        class="dads-carousel-single__image"
        src={slides[0].src}
        width={slides[0].width}
        height={slides[0].height}
        alt={slides[0].alt}
      />
    </svelte:element>
  </div>
{:else if slides.length}
  <!-- carousel.js が中身を組み替えるので、画像が変わったら全部作り直す -->
  {#key slides}
    <dads-carousel
      {...rest}
      class={["dads-carousel", className]}
      breakpoint-rem="64"
      role="region"
      aria-labelledby={heading ? `${id}-heading` : undefined}
      aria-label={heading ? undefined : label}
      data-js-unit="スライド"
      {@attach control}
    >
      <div class="dads-carousel__inner">
        {#if heading}
          <h2 id="{id}-heading" class="dads-carousel__heading">{heading}</h2>
        {/if}
        <div class="dads-carousel__panels">
          <div class="dads-carousel__panel-set">
            <p
              class="dads-carousel__number dads-carousel__panel-number"
              aria-current="true"
              aria-hidden="true"
              data-js-current-number
            >
              1
            </p>
            <div class="dads-carousel__main" aria-live="polite" aria-atomic="true">
              <div class="dads-carousel__main-panel" data-js-main-panel>
                <!-- svelte-ignore a11y_missing_attribute -- リンク先は carousel.js が付け替える -->
                <a class="dads-carousel__main-link" href={slides[0].href} data-js-main-link>
                  <span class="dads-u-visually-hidden" data-js-main-label>スライド1</span>
                  <div class="dads-carousel__image-container" data-js-main-images>
                    {@render image(slides[0], slides[0].alt)}
                  </div>
                </a>
              </div>
            </div>
            <p class="dads-carousel__next">
              <button type="button" data-js-next-button>
                <span class="dads-carousel__next-image-container" data-js-next-image-container>
                  {@render image(slides[1])}
                </span>
                <span class="dads-carousel__next-image-label">次のスライド</span>
              </button>
            </p>
            <div class="dads-carousel__main-bg"><div data-js-main-bg></div></div>
            <div class="dads-carousel__next-bg"><div data-js-next-bg></div></div>
          </div>
        </div>
        <div class="dads-carousel__controls">
          <dads-carousel-step-nav>
            <ul class="dads-carousel__step-nav" role="tablist" aria-label="スライド選択">
              {#each slides, i}
                <li role="presentation">
                  <button
                    class="dads-carousel__step dads-carousel__number"
                    type="button"
                    role="tab"
                  >
                    <span class="dads-u-visually-hidden">スライド</span>{i + 1}
                  </button>
                </li>
              {/each}
            </ul>
          </dads-carousel-step-nav>
          <p class="dads-carousel__page-nav">
            <button type="button" data-js-prev-slide-button>
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                <path
                  d="m5.27 8 5.33-5.33-.93-.94L3.4 8l6.27 6.27.93-.94L5.27 8Z"
                  fill="currentcolor"
                />
              </svg>
              <span class="dads-u-visually-hidden">前のスライド</span>
            </button>
            <span data-js-current-slide></span>
            <button type="button" data-js-next-slide-button>
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                <path
                  d="m6 1.73-.93.94L10.4 8l-5.33 5.33.93.94L12.27 8 6 1.73Z"
                  fill="currentcolor"
                />
              </svg>
              <span class="dads-u-visually-hidden">次のスライド</span>
            </button>
          </p>
          <details class="dads-carousel__others dads-disclosure">
            <summary class="dads-disclosure__summary">
              <svg
                class="dads-disclosure__icon"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="11" fill="currentcolor" />
                <circle
                  class="dads-disclosure__icon-circle"
                  cx="12"
                  cy="12"
                  r="8"
                  fill="currentcolor"
                />
                <path
                  class="dads-disclosure__icon-triangle"
                  d="M17 10H7L12 15L17 10Z"
                  fill="Canvas"
                />
              </svg>
              すべてのスライド
            </summary>
            <div class="dads-carousel__others-content dads-disclosure__content">
              <ul data-js-slide-container>
                {#each slides as slide, i}
                  <li class="dads-carousel__panel-set" data-js-slide>
                    <p class="dads-carousel__number dads-carousel__panel-number" aria-hidden="true">
                      {i + 1}
                    </p>
                    <div class="dads-carousel__main">
                      <!-- svelte-ignore a11y_missing_attribute -- リンク先のない画像もある -->
                      <a class="dads-carousel__main-link" href={slide.href}>
                        <span class="dads-u-visually-hidden">スライド{i + 1}</span>
                        <div class="dads-carousel__image-container">
                          {@render image(slide, slide.alt)}
                        </div>
                      </a>
                    </div>
                    <div class="dads-carousel__main-bg"><div data-js-bg-container></div></div>
                  </li>
                {/each}
              </ul>
            </div>
          </details>
        </div>
      </div>
    </dads-carousel>
  {/key}
{/if}
