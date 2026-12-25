import { expect, test } from "@playwright/test";

test("値と表示が変わる", async ({ page }) => {
  await page.goto("/progress-indicator", { waitUntil: "networkidle" });
  const bar = page.getByRole("progressbar", { name: "アップロード中" });
  await expect(bar).toHaveAttribute("aria-valuenow", "20");
  await expect(bar).toContainText("20");
  await page.getByRole("button", { name: "進める" }).click();
  await expect(bar).toHaveAttribute("aria-valuenow", "60");
  await page.getByRole("button", { name: "表示を切り替える" }).click();
  await expect(bar).toBeHidden();
});

test("値がないときは、進み具合を伝えない", async ({ page }) => {
  await page.goto("/progress-indicator", { waitUntil: "networkidle" });
  const bar = page.getByRole("progressbar", { name: "読み込み中" });
  await expect(bar).toBeVisible();
  await expect(bar).not.toHaveAttribute("aria-valuenow");
});
