<script lang="ts">
  import type { HTMLBlockquoteAttributes } from "svelte/elements";

  let { class: className, children, ...rest }: HTMLBlockquoteAttributes = $props();
</script>

<blockquote {...rest} class={["dads-blockquote", className]}>
  {@render children?.()}
</blockquote>
