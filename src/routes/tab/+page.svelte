<script lang="ts">
  import { Button, Tab } from "#lib";

  const tabs = [
    {
      id: "price",
      label: "料金",
      text: "月額800円です。年払いにすると、1か月分が無料になります。",
    },
    { id: "payment", label: "支払い方法", text: "クレジットカードと口座振替に対応しています。" },
    { id: "cancel", label: "解約", text: "設定の「契約」から、いつでも解約できます。" },
  ];
  let selected = $state("price");
</script>

<Tab label="料金プラン" {tabs} bind:selected>
  {#snippet panel(tab)}
    <p>{tab.text}</p>
  {/snippet}
</Tab>
<output>{selected}</output>
<Button variant="outline" onclick={() => (selected = "cancel")}>解約を開く</Button>

<Tab label="Tabキーで移動するプラン" {tabs} keys="tab" headingLevel={2}>
  {#snippet panel(tab)}
    <p>{tab.text}</p>
  {/snippet}
</Tab>

<Tab label="左に並べたプラン" {tabs} position="left" activation="manual">
  {#snippet panel(tab)}
    <p>{tab.text}</p>
  {/snippet}
</Tab>
