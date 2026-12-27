import { expect, test } from "@playwright/test";

test.beforeEach(({ page }) => page.goto("/horizontal-menu", { waitUntil: "networkidle" }));

test("メガメニューがボタンの下に開き、Escキーで閉じる", async ({ page }) => {
  const button = page.getByRole("button", { name: "商品" });
  const link = page.getByRole("link", { name: "文房具" });
  await button.click();
  await expect(link).toBeVisible();
  await expect(button).toHaveAttribute("aria-expanded", "true");
  const bar = (await button.boundingBox())!;
  // 開く動きが終わると、ボタンの下に収まる
  await expect
    .poll(async () => (await page.locator("dads-mega-menu", { has: link }).boundingBox())!.y)
    .toBeGreaterThanOrEqual(bar.y + bar.height);
  await page.keyboard.press("Escape");
  await expect(link).toBeHidden();
  await expect(button).toHaveAttribute("aria-expanded", "false");
});

test("中のリンクで移動すると閉じる", async ({ page }) => {
  await page.getByRole("button", { name: "商品" }).click();
  const link = page.getByRole("link", { name: "バッグ" });
  await link.click();
  await expect(page).toHaveURL("/horizontal-menu?bags");
  await expect(link).toBeHidden();
});

test("画像付きの項目を押すと、移動してメガメニューが閉じる", async ({ page }) => {
  await page.getByRole("button", { name: "特集" }).click();
  const link = page.getByRole("link", { name: "春の新商品" });
  await expect(link.locator("img")).toBeVisible();
  await expect(page.getByRole("link", { name: "店舗の案内 新規タブで開きます" })).toBeVisible();
  await link.click();
  await expect(page).toHaveURL(/\?spring$/);
  await expect(link).toBeHidden();
});
