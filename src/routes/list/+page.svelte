<script lang="ts">
  import { Link, List } from "#lib";
</script>

<List spacing={8}>
  <li>
    送るもの
    <List spacing={8}>
      <li>商品</li>
      <li>納品書</li>
    </List>
  </li>
  <li>返品の理由</li>
</List>

<List marker="number" spacing={8}>
  <li><span>1. </span>注文履歴を開く</li>
  <li><Link href="/"><span>2. </span>返品する商品を選ぶ</Link></li>
</List>
