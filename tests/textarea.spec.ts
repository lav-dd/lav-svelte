import { expect, test } from "@playwright/test";

test.beforeEach(({ page }) => page.goto("/textarea", { waitUntil: "networkidle" }));

test("文字数を数え、上限を超えたら知らせる", async ({ page }) => {
  const textarea = page.getByLabel("メモ");
  await expect(page.getByText("5 / 10")).toBeVisible();

  await textarea.fill("あいうえおかきくけこさし");
  await expect(page.getByText("12 / 10")).toBeVisible();
  await expect(page.getByText("2文字超過", { exact: true })).toBeAttached();
  expect(await textarea.evaluate((el: HTMLTextAreaElement) => el.validationMessage)).toBe(
    "2文字超過しています",
  );

  await page.getByRole("button", { name: "空にする" }).click();
  await expect(page.getByText("0 / 10")).toBeVisible();
  expect(await textarea.evaluate((el: HTMLTextAreaElement) => el.checkValidity())).toBe(true);
});
