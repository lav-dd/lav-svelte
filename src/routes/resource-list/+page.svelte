<script lang="ts">
  import { ResourceList } from "#lib";

  let checked = $state(false);
  let address = $state("home");
</script>

{#snippet icon()}
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentcolor"
    stroke-width="1.6"
    aria-hidden="true"
  >
    <path d="M6 3h8l4 4v14H6zM13.5 3v4.5H18M9 12h6M9 16h6" />
  </svg>
{/snippet}

{#snippet action()}
  <button class="dads-resource-list__action-button" type="button" aria-label="メニュー">
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentcolor" aria-hidden="true">
      <circle cx="12" cy="4.5" r="1.5" />
      <circle cx="12" cy="12" r="1.5" />
      <circle cx="12" cy="19.5" r="1.5" />
    </svg>
  </button>
{/snippet}

<ResourceList
  href="/"
  heading="12月の請求書"
  label="注文番号 1042"
  support="12月20日に発行"
  sub="240KB"
  {icon}
  {action}
/>
<ResourceList href="/button" heading="11月の領収書" appearance="list" whole={false} />
<ResourceList select="checkbox" heading="10月の領収書" support="10月31日に発行" bind:checked />
<ResourceList select="checkbox" heading="9月の領収書" disabled />
<output>{checked ? "選んだ" : "選んでいない"}</output>

<ResourceList select="radio" name="address" value="home" heading="自宅" bind:group={address} />
<ResourceList select="radio" name="address" value="office" heading="会社" bind:group={address} />
<p>お届け先: <span data-testid="address">{address}</span></p>
