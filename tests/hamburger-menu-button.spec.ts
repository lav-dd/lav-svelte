import { expect, test } from "@playwright/test";

test("actionで文字が変わる", async ({ page }) => {
  await page.goto("/hamburger-menu-button");
  await expect(page.getByRole("button", { name: "メニュー" })).toBeVisible();
  await expect(page.getByRole("button", { name: "閉じる" })).toBeVisible();
});
