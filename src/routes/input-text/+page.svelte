<script lang="ts">
  import { InputText } from "#lib";

  let name = $state("山田");
  let count = $state<number | null>(1);
  let ref = $state<HTMLInputElement | null>();
</script>

{#each ["lg", "md", "sm"] as const as size (size)}
  <InputText {size} aria-label={size} placeholder="山田 花子" />
{/each}
<InputText aria-label="エラー" aria-invalid="true" value="山田" />
<InputText aria-label="編集不可" readonly value="山田 花子" />
<InputText aria-label="無効" disabled value="山田 花子" />

<InputText aria-label="氏名" bind:value={name} bind:ref />
<InputText aria-label="個数" type="number" min="1" bind:value={count} />
<output>{JSON.stringify({ name, count })}</output>
<button type="button" onclick={() => (name = "佐藤")}>佐藤にする</button>
<button type="button" onclick={() => ref?.focus()}>氏名へ移動</button>
