import { expect, test } from "@playwright/test";

test.beforeEach(({ page }) => page.goto("/combobox-select", { waitUntil: "networkidle" }));

test("検索して選ぶ", async ({ page }) => {
  const trigger = page.getByLabel("都道府県");
  await expect(trigger).toHaveText("東京都");
  await trigger.click();
  // 検索欄には、開いたあとで少し遅れてフォーカスが移る
  await expect(page.getByRole("dialog").getByRole("combobox")).toBeFocused();
  await page.keyboard.type("北");
  await expect(page.getByRole("option")).toHaveCount(1);
  await page.getByRole("option", { name: "北海道" }).click();
  await expect(trigger).toHaveText("北海道");
  await expect(page.getByRole("status")).toContainText('"area":"hokkaido"');
});

test("変数を変えると、選択と送る値が変わる", async ({ page }) => {
  await page.getByRole("button", { name: "大阪府にする" }).click();
  await expect(page.getByLabel("都道府県")).toHaveText("大阪府");
  await page.getByRole("button", { name: "2つにする" }).click();
  await expect(page.getByLabel("配送する地域")).toHaveText(/北海道\s*東京都/);
  await page.getByRole("button", { name: "送信" }).click();
  await expect(page.getByRole("status")).toContainText(
    '[["area","osaka"],["many","hokkaido"],["many","tokyo"]]',
  );
  await page.getByRole("button", { name: "空にする" }).click();
  await expect(page.getByLabel("都道府県")).toHaveText("選択してください");
});

test("複数選び、選択を解除する", async ({ page }) => {
  const status = page.getByRole("status");
  await page.getByLabel("配送する地域").click();
  await page.getByRole("option", { name: "北海道" }).click();
  await expect(status).toContainText('"many":["hokkaido","osaka"]');
  await page.getByRole("button", { name: /並び替え/ }).click();
  await expect(page.getByRole("option").first()).toContainText("大阪府");
  await page.getByRole("button", { name: "選択解除" }).click();
  await expect(status).toContainText('"many":[]');
});

test("リセットすると最初の値に戻る", async ({ page }) => {
  await page.getByLabel("都道府県").click();
  await page.getByRole("option", { name: "大阪府" }).click();
  await expect(page.getByRole("status")).toContainText('"area":"osaka"');
  await page.getByRole("button", { name: "リセット" }).click();
  await expect(page.getByLabel("都道府県")).toHaveText("東京都");
  await expect(page.getByRole("status")).toContainText('"area":"tokyo"');
});

test("選択肢を入れ替えても、選んだ値が残る", async ({ page }) => {
  await page.getByRole("button", { name: "京都府を足す" }).click();
  await expect(page.getByLabel("都道府県")).toHaveText("東京都");
  await page.getByLabel("都道府県").click();
  await page.getByRole("option", { name: "京都府" }).click();
  await expect(page.getByRole("status")).toContainText('"area":"kyoto"');
});

test("無効とエラーを切り替える", async ({ page }) => {
  const trigger = page.getByLabel("都道府県");
  await page.getByRole("button", { name: "無効を切り替える" }).click();
  await expect(trigger).toBeDisabled();
  await page.getByRole("button", { name: "無効を切り替える" }).click();
  await expect(trigger).toBeEnabled();
  await page.getByRole("button", { name: "エラーを切り替える" }).click();
  await expect(trigger).toHaveAttribute("aria-invalid", "true");
  await expect(trigger).toHaveAccessibleDescription("＊選んでください。");
});

test("消してまた出しても動く", async ({ page }) => {
  const toggle = page.getByRole("button", { name: "表示を切り替える" });
  await page.getByRole("button", { name: "大阪府にする" }).click();
  await toggle.click();
  await expect(page.getByLabel("都道府県")).toHaveCount(0);
  await toggle.click();
  await expect(page.getByLabel("都道府県")).toHaveText("大阪府");
  await page.getByLabel("都道府県").click();
  await page.getByRole("option", { name: "北海道" }).click();
  await expect(page.getByRole("status")).toContainText('"area":"hokkaido"');
});

test("選択肢をまとめる", async ({ page }) => {
  await page.getByLabel("勘定科目").click();
  await expect(page.locator(".dads-combobox-select__group-label:visible")).toHaveText([
    "旅費交通費",
    "通信費",
  ]);
  await expect(page.getByRole("option", { name: "電話" })).toContainText("携帯電話を含む");
});
