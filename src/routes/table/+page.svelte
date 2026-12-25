<script lang="ts">
  import { Table, TableSortHeader } from "#lib";

  const orders = [
    { id: 1042, date: "12月20日", price: 4800 },
    { id: 1038, date: "12月12日", price: 2300 },
    { id: 1031, date: "12月3日", price: 12600 },
  ];
  let sort = $state<"ascending" | "descending">();
  const sorted = $derived(
    sort ? orders.toSorted((a, b) => (a.price - b.price) * (sort === "ascending" ? 1 : -1)) : orders,
  );
</script>

<div style="max-width: 100%; width: 32rem">
  <Table caption="12月の注文" width="full" cellBorder="bottom" rowHoverHighlight style="white-space: nowrap">
    <thead>
      <tr>
        <th class="dads-table__col-header" scope="col">注文番号</th>
        <th class="dads-table__col-header" scope="col">注文日</th>
        <TableSortHeader {sort} onclick={() => (sort = sort === "ascending" ? "descending" : "ascending")}>
          金額
        </TableSortHeader>
      </tr>
    </thead>
    <tbody>
      {#each sorted as order (order.id)}
        <tr>
          <th class="dads-table__row-header" scope="row">{order.id}</th>
          <td>{order.date}</td>
          <td>{order.price.toLocaleString("ja-JP")}円</td>
        </tr>
      {/each}
    </tbody>
  </Table>
</div>

<div style="width: 12rem">
  <Table size="dense" rowStripe cellBorder style="white-space: nowrap">
    <tbody>
      <tr><td>幅が足りない表は横にスクロールします</td><td>東京都</td></tr>
      <tr><td>影で続きがあることを示します</td><td>大阪府</td></tr>
    </tbody>
  </Table>
</div>
