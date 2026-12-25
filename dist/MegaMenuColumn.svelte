<script lang="ts">
  import type { ComponentProps } from "svelte";
  import MenuList from "./MenuList.svelte";

  let props: Pick<ComponentProps<typeof MenuList>, "heading" | "children"> = $props();
</script>

<div class="dads-mega-menu__menu">
  <MenuList {...props} />
</div>
