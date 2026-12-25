<script lang="ts">
  import { Button, StepNavigation } from "#lib";

  let current = $state(2);
  const steps = [
    { heading: "カート", description: "商品と数量" },
    { heading: "お届け先", description: "住所と日時" },
    { heading: "支払い", description: "カードか振込" },
    { heading: "確認", description: "内容の確認" },
  ];
</script>

<StepNavigation {steps} {current} />
<Button onclick={() => current++} disabled={current === steps.length}>次へ</Button>

<StepNavigation
  size="small"
  steps={[
    { heading: "入力", state: "done" },
    { heading: "本人確認", state: "completed-1" },
    { heading: "住所", state: "editing" },
    { heading: "口座", state: "error" },
    { heading: "紹介者", state: "skipped" },
    { heading: "完了" },
  ]}
/>

<StepNavigation
  aria-label="申し込みの手順"
  orientation="vertical"
  size="small"
  current={2}
  steps={[{ heading: "カート", href: "/" }, { heading: "支払い", href: "/button" }, { heading: "確認" }]}
/>
