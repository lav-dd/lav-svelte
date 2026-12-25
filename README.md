# lav-svelte

紫色のデザインシステム[lav-css](https://github.com/lav-dd/lav-css)を、Svelte 5のコンポーネントにしたものです。

見た目のCSSはlav-cssにあり、このリポジトリには置いていません。色や動きを変えるときはlav-cssを直します。見本は[lav-cssの一覧サイト](https://lav-dd.github.io/lav-css/)にあります。

## 使い方

npmには公開していないので、GitHubから入れます。lav-cssも一緒に入ります。

```sh
npm install github:lav-dd/lav-svelte
```

CSSはアプリで1回だけ読み込みます。SvelteKitなら `src/routes/+layout.svelte` に書きます。

```svelte
<script>
  import "lav-svelte/fonts.css";
  import "lav-svelte/lav.css";

  let { children } = $props();
</script>

{@render children()}
```

あとは、使うページで読み込みます。

```svelte
<script>
  import { Button } from "lav-svelte";
</script>

<Button variant="outline" size="lg" onclick={() => alert("保存しました")}>保存する</Button>
<Button href="/settings">設定を開く</Button>
```

ページの背景と文字色の付け方、ダークモード、対応ブラウザはlav-cssと同じです。[lav-cssのREADME](https://github.com/lav-dd/lav-css#readme)を見てください。

## プロパティの決まり

- 名前は、lav-cssの属性から `data-` を取ったものです。`data-size` は `size` になります。HTMLの属性と重なる2つは名前を変えていて、`data-type` は `variant`、`data-style` は `appearance` です。
- 見出しの文字は `heading`、見出しの段階は `headingLevel` で渡します。
- アイコンは中身に書き、lav-cssのクラス（`dads-button__icon` など）を付けます。
- `onclick` や `aria-label` など、ほかの属性はそのままHTMLの要素に付きます。`class` は元のクラスに足されます。
- 開閉や選択の状態は `bind:open`、`bind:selected`、`bind:page` のように受け渡します。

動く部品は、必要なlav-cssのスクリプトを自分で読み込みます。CDNの `lav.js` も読み込むと、同じスクリプトが2回動いてエラーになるので、読み込まないでください。

```svelte
<script>
  import { Button, ModalDialog } from "lav-svelte";

  let open = $state(false);
</script>

<Button onclick={() => (open = true)}>下書きを削除</Button>

<ModalDialog heading="下書きを削除しますか？" bind:open>
  <p>削除した下書きは元に戻せません。</p>
  {#snippet actions()}
    <Button onclick={() => (open = false)}>削除する</Button>
  {/snippet}
</ModalDialog>
```

## フォーム

入力欄は `FormControlLabel` の中に置きます。ラベル、補足、エラーの文が、読み上げでも入力欄と結び付きます。`error` に文を入れると、入力欄もエラーの表示になります。

```svelte
<script>
  import { DatePicker, FormControlLabel, InputText } from "lav-svelte";

  let email = $state("");
  let date = $state("");
  let invalid = $state(false);
</script>

<FormControlLabel label="メールアドレス" requirement="required" support="確認のメールを送ります。">
  <InputText type="email" bind:value={email} />
</FormControlLabel>

<FormControlLabel label="配送希望日" error={invalid ? "＊正しい日付を入力してください。" : ""} group>
  <DatePicker bind:value={date} bind:invalid />
</FormControlLabel>
```

- `Radio`、`Checkbox`、`DatePicker` のように入力欄が2つ以上あるときは、`FormControlLabel` に `group` を付けます。
- `Calendar` と `DatePicker` の日付は `YYYY-MM-DD` の文字列です。
- `ComboboxSelect`、`Calendar`、`DatePicker`、`FileUpload` は、画面に出たあとでlav-cssのスクリプトを自動で読み込みます。

## 開発

```sh
npm install
npm run dev     # 見本のページを開く
npm run check   # 型を確かめる
npm run build   # distを作り直す
npm test        # Chromiumで動かして確かめる。初回は npx playwright install chromium
```

GitHubからそのまま入れられるように、`dist/` もコミットしています。`src/lib/` を変えたら `npm run build` を実行してください。

コンポーネントを足すときは、次の4つを書きます。

1. `src/lib/名前.svelte`。名前はlav-cssのクラス名から `dads-` を取ったもの（`dads-input-text` なら `InputText`）
2. `src/lib/index.ts` に1行。アルファベット順
3. `src/routes/クラス名/+page.svelte` に見本。目次には自動で出る
4. `tests/クラス名.spec.ts` にテスト。見本のページを開いて確かめる

lav-cssのスクリプトは読み込んだ時点で `document` を使うので、サーバーでは動きません。`onMount` か `$effect` の中で `import("lav-css/components/dialog-motion.js")` のように読み込みます。

`dads-` で始まるカスタム要素を使うときは、`src/lib/internal/custom-elements.ts` の `prepareCustomElements()` をスクリプトの中で呼びます。呼ばないと、Safariでは最初に出した要素が動かないことがあります。

使うlav-cssの版は `package.json` のコミット番号で固定しています。lav-cssを変えたら、番号を新しくします。

```sh
npm install github:lav-dd/lav-css#コミット番号
```

## ライセンス

[MIT](LICENSE)です。lav-cssに含まれるデジタル庁デザインシステムの著作権表示は、[lav-cssのTHIRD_PARTY_LICENSES.md](https://github.com/lav-dd/lav-css/blob/main/THIRD_PARTY_LICENSES.md)にあります。
