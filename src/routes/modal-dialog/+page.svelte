<script lang="ts">
  import { Button, ModalDialog } from "#lib";

  let open = $state(false);
  let fixed = $state(false);
  let closed = $state(0);
</script>

<Button onclick={() => (open = true)}>下書きを削除</Button>
<p>閉じた回数: <output>{closed}</output></p>

<ModalDialog heading="下書きを削除しますか？" bind:open onclose={() => closed++}>
  <p>削除した下書きは元に戻せません。</p>
  <input type="file" aria-label="添付ファイル" />
  {#snippet actions()}
    <Button variant="outline" onclick={() => (open = false)}>キャンセル</Button>
    <Button onclick={() => (open = false)}>削除する</Button>
  {/snippet}
</ModalDialog>

<Button variant="outline" onclick={() => (fixed = true)}>利用規約を読む</Button>

<ModalDialog heading="利用規約の変更" width="36rem" scroll="inner" bind:open={fixed}>
  {#each { length: 12 }}
    <p>料金を変更するときは、30日前までにメールで連絡します。</p>
  {/each}
  {#snippet actions()}
    <Button onclick={() => (fixed = false)}>同意する</Button>
  {/snippet}
</ModalDialog>
