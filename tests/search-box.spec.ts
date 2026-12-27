import { expect, test } from "@playwright/test";

test.beforeEach(({ page }) => page.goto("/search-box", { waitUntil: "networkidle" }));

test("言葉と検索対象を送る", async ({ page }) => {
  const form = page.getByRole("search");
  await form.getByLabel("検索対象").selectOption("title");
  await form.getByRole("searchbox", { name: "検索" }).fill("請求書");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("status")).toHaveText("title:請求書");
});

test("詳細検索を開く", async ({ page }) => {
  await page.getByText("詳細検索").click();
  await page.getByText("添付ファイルあり").click();
  await expect(page.getByRole("checkbox", { name: "添付ファイルあり" })).toBeChecked();
});
