<script lang="ts">
  import { Select } from "#lib";

  const areas = ["東京都", "大阪府", "福岡県"];
  let area = $state("大阪府");
</script>

<Select aria-label="都道府県" bind:value={area}>
  {#each areas as name (name)}
    <option>{name}</option>
  {/each}
</Select>
<button type="button" onclick={() => (area = "福岡県")}>福岡県にする</button>
<output>{area}</output>

{#each ["lg", "md", "sm"] as const as size (size)}
  <Select {size} aria-label={size}><option>東京都</option></Select>
{/each}
<Select aria-label="エラー" aria-invalid="true"><option>選択してください</option></Select>
<Select aria-label="無効" disabled><option>東京都</option></Select>
