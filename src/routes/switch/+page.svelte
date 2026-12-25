<script lang="ts">
  import { FormControlLabel, SwitchMode, SwitchOnOff } from "#lib";

  let notify = $state(true);
  let view = $state("list");
  let sent = $state("");
</script>

<form
  onsubmit={(event) => {
    event.preventDefault();
    sent = JSON.stringify([...new FormData(event.currentTarget)]);
  }}
>
  <FormControlLabel label="メール通知" support="返信が付いたときに届きます。">
    <SwitchOnOff name="notify" bind:checked={notify} />
  </FormControlLabel>
  <button type="submit">送信</button>
</form>
<SwitchOnOff aria-label="無効" checked disabled />

<SwitchMode
  bind:value={view}
  options={[
    { value: "list", label: "リスト" },
    { value: "map", label: "地図" },
  ]}
/>
<output>{notify} {view} {sent}</output>
