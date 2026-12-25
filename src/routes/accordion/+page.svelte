<script lang="ts">
  import { Accordion } from "#lib";

  let open = $state(false);
</script>

<div style="width: 100%">
  <Accordion heading="送料はいくらですか？" bind:open>
    全国一律500円です。5,000円以上の注文では無料になります。
  </Accordion>
  <Accordion heading="返品できますか？" headingLevel={4} open backLink>
    届いてから14日以内なら返品できます。未使用のものに限ります。
  </Accordion>
</div>
<output>{open ? "開いている" : "閉じている"}</output>
