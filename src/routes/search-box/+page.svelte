<script lang="ts">
  import { Checkbox, SearchBox } from "#lib";

  let word = $state("");
  let scope = $state("");
  let sent = $state("");
</script>

<form
  role="search"
  onsubmit={(event) => {
    event.preventDefault();
    sent = `${scope}:${word}`;
  }}
>
  <SearchBox
    bind:value={word}
    bind:scope
    scopes={[
      { value: "", label: "すべて" },
      { value: "title", label: "件名" },
    ]}
  >
    {#snippet detail()}
      <Checkbox size="sm">添付ファイルあり</Checkbox>
    {/snippet}
  </SearchBox>
</form>
<output>{sent}</output>

<SearchBox size="md" label="ヘルプを検索" />
<SearchBox size="sm" label="社員を検索" />
