<script lang="ts">
  import { Textarea } from "#lib";

  let memo = $state("こんにちは");
</script>

<Textarea aria-label="メモ" cols={32} max={10} bind:value={memo} />
<button type="button" onclick={() => (memo = "")}>空にする</button>
<output>{memo}</output>

<Textarea aria-label="エラー" aria-invalid="true" />
<Textarea aria-label="無効" disabled value="入力できません" />
