import { expect, test } from "@playwright/test";

test.beforeEach(({ page }) => page.goto("/menu-list", { waitUntil: "networkidle" }));

test("押すと子メニューが開き、expandedに伝わる", async ({ page }) => {
  const item = page.getByRole("button", { name: "注文" });
  const child = page.getByRole("link", { name: "領収書" });
  await expect(child).toBeHidden();
  await item.click();
  await expect(item).toHaveAttribute("aria-expanded", "true");
  await expect(child).toBeVisible();
  await expect(page.getByRole("status")).toHaveText("開いている");
  await item.click();
  await expect(child).toBeHidden();
  await expect(page.getByRole("status")).toHaveText("閉じている");
});

test("expandedを変えると、子メニューが開閉する", async ({ page }) => {
  const toggle = page.getByRole("button", { name: "子メニューを切り替える" });
  const child = page.getByRole("link", { name: "領収書" });
  await toggle.click();
  await expect(child).toBeVisible();
  await expect(page.getByRole("button", { name: "注文" })).toHaveAttribute("aria-expanded", "true");
  await toggle.click();
  await expect(child).toBeHidden();
});

test("今いる項目と、最初から開いた子メニュー", async ({ page }) => {
  await expect(page.getByRole("link", { name: "ホーム" })).toHaveAttribute("aria-current", "page");
  await expect(page.getByRole("link", { name: "通知" })).toBeVisible();
});

test("新しいタブで開く項目は、文字の後ろにアイコンが付く", async ({ page }) => {
  const link = page.getByRole("link", { name: "ヘルプ 新規タブで開きます" });
  await expect(link).toHaveAttribute("target", "_blank");
  await expect(link.locator(".dads-menu-list__label .dads-menu-list__tail-icon")).toBeVisible();
});
