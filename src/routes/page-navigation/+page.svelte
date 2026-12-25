<script lang="ts">
  import { PageNavigation } from "#lib";

  let page = $state(1);
</script>

<PageNavigation total={3} bind:page />
<output>{page}ページ目</output>
<PageNavigation total={10} page={5} variant="outline" size="md" label="注文のページ" />
