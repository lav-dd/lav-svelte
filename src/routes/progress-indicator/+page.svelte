<script lang="ts">
  import { Button, ProgressIndicator } from "#lib";

  let value = $state(20);
  let active = $state(true);
</script>

<Button onclick={() => (value += 40)}>進める</Button>
<Button variant="outline" onclick={() => (active = !active)}>表示を切り替える</Button>

<ProgressIndicator label="アップロード中" shape="line" {value} {active} announce />
<ProgressIndicator />
<ProgressIndicator label="送信中" variant="inlined" />
