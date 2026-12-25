<script lang="ts">
  import { ComboboxSelect, FormControlLabel } from "#lib";

  const areas = [
    { value: "hokkaido", label: "北海道", sortKey: "ほっかいどう" },
    { value: "tokyo", label: "東京都", sortKey: "とうきょうと" },
    { value: "osaka", label: "大阪府", sortKey: "おおさかふ" },
    { value: "okinawa", label: "沖縄県", sortKey: "おきなわけん", disabled: true },
  ];

  let options = $state.raw(areas);
  let area = $state("tokyo");
  let many = $state<string[]>(["osaka"]);
  let disabled = $state(false);
  let error = $state("");
  let shown = $state(true);
  let sent = $state("");
</script>

<form
  onsubmit={(event) => {
    event.preventDefault();
    sent = JSON.stringify([...new FormData(event.currentTarget)]);
  }}
>
  {#if shown}
    <FormControlLabel label="都道府県" {error}>
      <ComboboxSelect name="area" {options} {disabled} bind:value={area} style="width: 20rem" />
    </FormControlLabel>
  {/if}
  <FormControlLabel label="配送する地域">
    <ComboboxSelect name="many" options={areas} multiple controls bind:value={many} style="width: 20rem" />
  </FormControlLabel>
  <button type="submit">送信</button>
  <button type="reset">リセット</button>
</form>
<output>{JSON.stringify({ area, many })} {sent}</output>

<div>
  <button type="button" onclick={() => (area = "osaka")}>大阪府にする</button>
  <button type="button" onclick={() => (many = ["hokkaido", "tokyo"])}>2つにする</button>
  <button type="button" onclick={() => (area = "")}>空にする</button>
  <button type="button" onclick={() => (options = [...areas, { value: "kyoto", label: "京都府", sortKey: "きょうとふ" }])}>京都府を足す</button>
  <button type="button" onclick={() => (disabled = !disabled)}>無効を切り替える</button>
  <button type="button" onclick={() => (error = error ? "" : "＊選んでください。")}>エラーを切り替える</button>
  <button type="button" onclick={() => (shown = !shown)}>表示を切り替える</button>
</div>

<ComboboxSelect
  aria-label="勘定科目"
  size="sm"
  required
  options={[
    { group: "旅費交通費", items: [{ value: "train", label: "電車・バス" }, { value: "taxi", label: "タクシー" }] },
    { group: "通信費", items: [{ value: "phone", label: "電話", subLabel: "携帯電話を含む" }] },
  ]}
/>
