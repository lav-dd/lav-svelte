<script lang="ts">
  import { DatePicker, FormControlLabel } from "#lib";

  let value = $state("2027-01-15");
  let invalid = $state(false);
  let birthday = $state("");
</script>

<FormControlLabel
  label="配送希望日"
  requirement="required"
  error={invalid ? "＊正しい日付を入力してください。" : ""}
  group
>
  <DatePicker name="delivery" min="2027-01-01" max="2027-12-31" bind:value bind:invalid />
</FormControlLabel>
<output>{JSON.stringify({ value, birthday })}</output>
<button type="button" onclick={() => (value = "2027-03-01")}>3月1日にする</button>

<FormControlLabel label="生年月日" group>
  <DatePicker variant="separated" calendar={false} bind:value={birthday} />
</FormControlLabel>

{#each ["lg", "md", "sm"] as const as size (size)}
  <DatePicker {size} aria-label={size} />
{/each}
<DatePicker disabled value="2027-01-15" />
<DatePicker readonly value="2027-01-15" />
