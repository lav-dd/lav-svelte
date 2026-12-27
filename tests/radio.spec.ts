import { expect, test } from "@playwright/test";

test.beforeEach(({ page }) => page.goto("/radio", { waitUntil: "networkidle" }));

test("選んだ値と変数が両方向でつながる", async ({ page }) => {
  const card = page.getByRole("radio", { name: "クレジットカード" });
  const bank = page.getByRole("radio", { name: "銀行振込" });
  await expect(card).toBeChecked();
  await bank.check();
  await expect(card).not.toBeChecked();
  await expect(page.getByRole("status")).toHaveText("bank");
  await page.getByRole("button", { name: "カードに戻す" }).click();
  await expect(card).toBeChecked();
});

test("矢印キーで選べる", async ({ page }) => {
  await page.getByRole("radio", { name: "クレジットカード" }).focus();
  await page.keyboard.press("ArrowDown");
  await expect(page.getByRole("status")).toHaveText("bank");
});
