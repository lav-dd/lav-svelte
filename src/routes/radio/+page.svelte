<script lang="ts">
  import { FormControlLabel, Radio } from "#lib";

  let payment = $state("card");
</script>

<FormControlLabel label="支払い方法" group>
  <Radio bind:group={payment} value="card">クレジットカード</Radio>
  <Radio bind:group={payment} value="bank">銀行振込</Radio>
  <Radio bind:group={payment} value="cash" disabled>代金引換</Radio>
</FormControlLabel>
<output>{payment}</output>
<button type="button" onclick={() => (payment = "card")}>カードに戻す</button>

{#each ["lg", "md", "sm"] as const as size (size)}
  <Radio {size} group={size} value={size} name="size-{size}">{size}</Radio>
{/each}
<Radio value="x" aria-invalid="true">エラー</Radio>
