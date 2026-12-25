import { expect, test } from "@playwright/test";

test.beforeEach(({ page }) => page.goto("/menu-list-box", { waitUntil: "networkidle" }));

test("選ぶとonclickが動き、閉じてボタンに戻る", async ({ page }) => {
  const opener = page.getByRole("button", { name: "操作" });
  await opener.click();
  await page.getByRole("menuitem", { name: "複製" }).click();
  await expect(page.getByRole("status")).toHaveText("複製");
  await expect(page.getByRole("menu")).toBeHidden();
  await expect(opener).toBeFocused();
});

test("矢印キーで選び、Escキーで閉じる", async ({ page }) => {
  const opener = page.getByRole("button", { name: "操作" });
  await opener.press("ArrowDown");
  await expect(page.getByRole("menuitem", { name: "編集" })).toBeFocused();
  await page.keyboard.press("ArrowUp");
  await expect(page.getByRole("menuitem", { name: "削除" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(opener).toHaveAttribute("aria-expanded", "false");
  await expect(opener).toBeFocused();
});
