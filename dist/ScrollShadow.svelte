<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import { prepareCustomElements } from "./internal/custom-elements.js";

  type Props = Omit<HTMLAttributes<HTMLElement>, "title" | "children" | "onchange"> & {
    /** 中身の左右に空ける幅。外側の余白まで影を広げるときに使う */
    padding?: string;
    /** 横に長い中身。表など */
    children: Snippet;
  };

  let { padding = "0px", children, class: className, ...rest }: Props = $props();

  prepareCustomElements();

  $effect(() => {
    import("lav-css/components/scroll-shadow.js");
  });
</script>

<dads-scroll-shadow {...rest} class={className} style:--scroll-shadow-padding={padding}>
  {@render children()}
</dads-scroll-shadow>
