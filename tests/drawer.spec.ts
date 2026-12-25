import { expect, test } from "@playwright/test";

test.beforeEach(({ page }) => page.goto("/drawer", { waitUntil: "networkidle" }));

test("左右の端から開いて閉じる", async ({ page }) => {
  await page.getByRole("button", { name: "右から開く" }).click();
  const drawer = page.getByRole("dialog", { name: "設定" });
  await expect(drawer).toHaveCSS("translate", "0px");
  const box = (await drawer.boundingBox())!;
  expect(box.x + box.width).toBeCloseTo(page.viewportSize()!.width, 0);
  await drawer.getByRole("button", { name: "閉じる" }).click();
  await expect(drawer).toBeHidden();
});

test("中のリンクで移動すると閉じる", async ({ page }) => {
  await page.getByRole("button", { name: "メニュー" }).click();
  const drawer = page.getByRole("dialog", { name: "メニュー" });
  await drawer.getByRole("button", { name: "注文" }).click();
  await expect(drawer.getByRole("link", { name: "領収書" })).toBeVisible();
  await expect(drawer).toBeVisible();
  await drawer.getByRole("link", { name: "お知らせ" }).click();
  await expect(page).toHaveURL("/drawer?news");
  await expect(drawer).toBeHidden();
});
