<script lang="ts">
  import { Button, NotificationBanner } from "#lib";

  let open = $state(true);
  let closed = $state(0);
</script>

<Button onclick={() => (open = !open)}>保存の結果を切り替える</Button>
<output>{open ? "出ている" : "閉じている"} {closed}</output>

<NotificationBanner
  variant="success"
  heading="変更を保存しました"
  bind:open
  onclose={() => closed++}
>
  <p>プロフィールに反映されています。</p>
</NotificationBanner>

{#each ["error", "warning", "info-1", "info-2"] as const as variant (variant)}
  <NotificationBanner
    {variant}
    appearance="color-chip"
    heading="1月5日にメンテナンスを行います"
    closeButton={false}
  >
    <p>午前2時から4時まで利用できません。</p>
    {#snippet actions()}
      <Button variant="outline">あとで</Button>
    {/snippet}
  </NotificationBanner>
{/each}
