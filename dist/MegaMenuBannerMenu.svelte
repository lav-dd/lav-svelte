<script lang="ts">
  import type { Snippet } from "svelte";

  type Props = {
    /** MegaMenuBanner を並べる */
    children: Snippet;
  };

  let { children }: Props = $props();
</script>

<div class="dads-mega-menu__banner-menu">
  <ul class="dads-mega-menu__banner-list">
    {@render children()}
  </ul>
</div>
