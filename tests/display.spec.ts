import { expect, test } from "@playwright/test";

test("accordion: 押すと開き、bind:openに伝わる", async ({ page }) => {
  await page.goto("/accordion", { waitUntil: "networkidle" });
  await expect(page.getByRole("status")).toHaveText("閉じている");
  await page.getByRole("heading", { name: "送料はいくらですか？", level: 3 }).click();
  await expect(page.getByText("全国一律500円です。")).toBeVisible();
  await expect(page.getByRole("status")).toHaveText("開いている");
});

test("accordion: 「先頭に戻る」リンクはsummaryを指す", async ({ page }) => {
  await page.goto("/accordion", { waitUntil: "networkidle" });
  const link = page.getByRole("link", { name: "「返品できますか？」の先頭に戻る" });
  const href = await link.getAttribute("href");
  await expect(page.locator(href!)).toContainText("返品できますか？");
});

test("disclosure: 押すと開く", async ({ page }) => {
  await page.goto("/disclosure", { waitUntil: "networkidle" });
  await page.getByText("メールが届かないとき").click();
  await expect(page.getByText("迷惑メールフォルダーを")).toBeVisible();
});

test("blockquote: 属性がblockquoteに付く", async ({ page }) => {
  await page.goto("/blockquote", { waitUntil: "networkidle" });
  await expect(page.locator("blockquote.dads-blockquote")).toHaveAttribute("cite", "https://example.com/returns");
});

test("breadcrumb: 最後の項目が今のページになる", async ({ page }) => {
  await page.goto("/breadcrumb", { waitUntil: "networkidle" });
  const nav = page.getByRole("navigation", { name: "現在位置" });
  await expect(nav.getByRole("link")).toHaveText(["ホーム", "設定"]);
  await expect(nav.locator("[aria-current=page]")).toHaveText("通知");
  await expect(page.getByText("今のページ")).toBeVisible();
});

test("card: 作例6はカードのどこを押しても選べる", async ({ page }) => {
  await page.goto("/card", { waitUntil: "networkidle" });
  // 見出しのlabelがカード全体を覆っているので、forceで座標を押す
  await page.getByText("所要時間は40分です。", { exact: true }).click({ force: true });
  await expect(page.getByRole("checkbox", { name: "摘み取り体験コース" })).toBeChecked();
  await expect(page.getByRole("status")).toHaveText("選んだ");
});

test("chip-label: 種類と色が付く", async ({ page }) => {
  await page.goto("/chip-label", { waitUntil: "networkidle" });
  const label = page.getByTitle("今の状態");
  await expect(label).toHaveAttribute("data-style", "filled-1");
  await expect(label).toHaveAttribute("data-color", "purple");
});

test("description-list: 番号がdtの最初のspanに入る", async ({ page }) => {
  await page.goto("/description-list", { waitUntil: "networkidle" });
  const list = page.locator("[data-marker=custom]");
  await expect(list.locator("dt > span:first-child")).toHaveText(["1.", "2."]);
  await expect(list.getByRole("definition").first()).toHaveText("届いたときの箱を使えます。");
});

test("divider: 飾りの線は区切りとして読まれない", async ({ page }) => {
  await page.goto("/divider", { waitUntil: "networkidle" });
  await expect(page.locator(".dads-divider")).toHaveCount(2);
  await expect(page.getByRole("separator")).toHaveCount(1);
});

test("emergency-banner: 日時とリンクが出る", async ({ page }) => {
  await page.goto("/emergency-banner", { waitUntil: "networkidle" });
  await expect(page.getByRole("heading", { level: 2 })).toContainText("【緊急】");
  await expect(page.locator("time")).toHaveAttribute("datetime", "2026-12-24T06:00:00+09:00");
  await expect(page.getByRole("link", { name: "配送状況を確認する 新規タブで開きます" })).toBeVisible();
});

test("heading: 段階、印、上の文字を変えられる", async ({ page }) => {
  await page.goto("/heading", { waitUntil: "networkidle" });
  await expect(page.getByRole("heading", { name: "お知らせ", level: 1 })).toHaveCSS("font-size", "45px");
  await expect(page.locator("hgroup[data-chip]")).toContainText("2026年12月");
  await expect(page.locator(".dads-heading").nth(1)).not.toHaveAttribute("data-chip");
});

test("image: 属性はimgに付き、hrefでリンクになる", async ({ page }) => {
  await page.goto("/image", { waitUntil: "networkidle" });
  await expect(page.getByRole("figure").first()).toContainText("夏の企画展のメインビジュアル");
  const link = page.getByRole("link", { name: "企画展のページへ" });
  await expect(link.getByRole("img")).toHaveAttribute("loading", "lazy");
});

test("link: 新しいタブのときだけアイコンが付く", async ({ page }) => {
  await page.goto("/link", { waitUntil: "networkidle" });
  await expect(page.locator("main .dads-link").first().locator("svg")).toHaveCount(0);
  await expect(page.getByRole("link", { name: /^ヘルプ\s*新規タブで開きます$/ })).toBeVisible();
});

test("utility-link: 前のアイコンと新しいタブのアイコン", async ({ page }) => {
  await page.goto("/utility-link", { waitUntil: "networkidle" });
  await expect(page.getByRole("link", { name: "ヘルプ" }).locator(".dads-utility-link__lead-icon")).toBeVisible();
  await expect(page.getByRole("link", { name: /採用情報/ }).locator(".dads-utility-link__tail-icon")).toBeVisible();
});

test("list: 番号と入れ子", async ({ page }) => {
  await page.goto("/list", { waitUntil: "networkidle" });
  await expect(page.locator("main > .dads-list")).toHaveCount(2);
  await expect(page.locator("[data-marker=number] > li")).toHaveCount(2);
});

test("notice-block: 見出しの段階を選べる", async ({ page }) => {
  await page.goto("/notice-block", { waitUntil: "networkidle" });
  await expect(page.getByRole("note")).toHaveCount(5);
  await expect(page.getByRole("heading", { name: "領収書の宛名", level: 3 })).toHaveCount(4);
  await expect(page.getByRole("heading", { name: "送料" })).toHaveCount(0);
});

test("resource-list: 行全体か見出しだけがリンクになる", async ({ page }) => {
  await page.goto("/resource-list", { waitUntil: "networkidle" });
  await expect(page.getByRole("link", { name: /12月の請求書/ })).toContainText("240KB");
  await expect(page.getByRole("link", { name: "11月の領収書" })).toHaveAttribute("href", "/button");
});

test("resource-list: チェックボックスとラジオボタンの値が伝わる", async ({ page }) => {
  await page.goto("/resource-list", { waitUntil: "networkidle" });
  await page.getByText("10月31日に発行").click({ force: true });
  await expect(page.getByRole("status")).toHaveText("選んだ");
  await expect(page.getByRole("checkbox", { name: "9月の領収書" })).toBeDisabled();

  await expect(page.getByRole("radio", { name: "自宅" })).toBeChecked();
  await page.getByText("会社").click();
  await expect(page.getByRole("radio", { name: "自宅" })).not.toBeChecked();
  await expect(page.getByTestId("address")).toHaveText("office");
});

test("step-navigation: currentから状態が決まる", async ({ page }) => {
  await page.goto("/step-navigation", { waitUntil: "networkidle" });
  const steps = page.locator(".dads-step-navigation").first();
  await expect(steps.locator("[aria-current]")).toContainText("お届け先");
  await page.getByRole("button", { name: "次へ" }).click();
  await expect(steps.locator("[aria-current]")).toContainText("支払い");
  await expect(steps.locator("[data-state=done]")).toHaveCount(2);
  await expect(steps).toContainText("全4ステップ中、3ステップ目");
  await expect(page.getByRole("navigation", { name: "申し込みの手順" }).getByRole("link")).toHaveCount(2);
});

test("table: 見出しを押すと並べ替わる", async ({ page }) => {
  await page.goto("/table", { waitUntil: "networkidle" });
  const table = page.getByRole("figure", { name: "12月の注文" });
  const ids = table.getByRole("rowheader");
  await expect(ids).toHaveText(["1042", "1038", "1031"]);
  await page.getByRole("button", { name: "金額" }).click();
  await expect(ids).toHaveText(["1038", "1042", "1031"]);
  await expect(table.getByRole("columnheader", { name: "金額" })).toHaveAttribute("aria-sort", "ascending");
});

test("table: はみ出した側に影が出る", async ({ page }) => {
  await page.goto("/table", { waitUntil: "networkidle" });
  await expect(page.locator(".dads-scroll-shadow__right").last()).toHaveCSS("opacity", "1");
  await expect(page.locator(".dads-scroll-shadow__right").first()).toHaveCSS("opacity", "0");
});
