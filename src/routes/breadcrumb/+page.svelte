<script lang="ts">
  import { Breadcrumb } from "#lib";

  const items = [{ label: "ホーム", href: "/" }, { label: "設定", href: "/button" }, { label: "通知" }];
</script>

<Breadcrumb {items} home />
<Breadcrumb {items} label="今のページ" showLabel />
