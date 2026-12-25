<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";

  type Props = Omit<HTMLAttributes<HTMLElement>, "title" | "children" | "onchange"> & {
    /** メニューの名前。読み上げに使う */
    label: string;
    /** HorizontalMenuItem を並べる */
    children: Snippet;
  };

  let { label, children, class: className, ...rest }: Props = $props();
</script>

<nav {...rest} aria-label={label}>
  <ul class={["dads-horizontal-menu", className]} data-js-mega-menu-navigation>
    {@render children()}
  </ul>
</nav>
