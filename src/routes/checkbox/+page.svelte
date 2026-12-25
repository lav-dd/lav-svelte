<script lang="ts">
  import { Checkbox, FormControlLabel } from "#lib";

  const days = ["月", "火", "水"];
  let agreed = $state(false);
  let selected = $state(["火"]);
</script>

<Checkbox bind:checked={agreed}>利用規約に同意する</Checkbox>

<Checkbox
  checked={selected.length === days.length}
  indeterminate={selected.length > 0 && selected.length < days.length}
  onchange={({ currentTarget }) => (selected = currentTarget.checked ? [...days] : [])}
>
  すべて
</Checkbox>
<FormControlLabel label="曜日" group>
  {#each days as day (day)}
    <Checkbox bind:group={selected} value={day}>{day}</Checkbox>
  {/each}
</FormControlLabel>
<output>{JSON.stringify({ agreed, selected })}</output>

{#each ["lg", "md", "sm"] as const as size (size)}
  <Checkbox {size} checked>{size}</Checkbox>
{/each}
<FormControlLabel label="エラー" error="＊1つ以上選んでください。" group>
  <Checkbox>選択肢</Checkbox>
</FormControlLabel>
<Checkbox checked disabled>無効</Checkbox>
