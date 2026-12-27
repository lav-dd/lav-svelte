import { expect, test } from "@playwright/test";

test("actionで文字が変わる", async ({ page }) => {
  await page.goto("/hamburger-menu-button", { waitUntil: "networkidle" });
  await expect(page.locator(".dads-hamburger-menu-button", { hasText: "メニュー" })).toBeVisible();
  await expect(page.locator(".dads-hamburger-menu-button", { hasText: "閉じる" })).toBeVisible();
});

test("アイコンだけのボタンにも名前が付く", async ({ page }) => {
  await page.goto("/hamburger-menu-button", { waitUntil: "networkidle" });
  const buttons = page.locator(".dads-hamburger-menu-icon-button");
  await expect(buttons.nth(0)).toHaveAccessibleName("メニュー");
  await expect(buttons.nth(1)).toHaveAccessibleName("閉じる");
});
