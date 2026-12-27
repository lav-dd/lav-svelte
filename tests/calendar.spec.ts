import { expect, test } from "@playwright/test";

test.beforeEach(({ page }) => page.goto("/calendar", { waitUntil: "networkidle" }));

test("日付を選び、消す", async ({ page }) => {
  await expect(page.getByRole("button", { name: /選択中 2027年1月15日/ })).toBeVisible();
  await page.getByRole("button", { name: /1月20日/ }).click();
  await expect(page.getByRole("status")).toHaveText("2027-01-20");
  await page.getByRole("button", { name: "削除" }).click();
  await expect(page.getByRole("status")).toBeEmpty();
});

test("変数を変えると、その月を開く", async ({ page }) => {
  await page.getByRole("button", { name: "2月3日にする" }).click();
  await expect(page.getByRole("button", { name: /選択中 2027年2月3日/ })).toBeVisible();
});

test("範囲の外は選べない。範囲を変えても、選んだ日付が残る", async ({ page }) => {
  // 範囲の外の日付は隠れる
  await expect(page.getByRole("button", { name: /1月10日/ })).toBeVisible();
  await expect(page.getByRole("button", { name: /1月9日/ })).toHaveCount(0);
  const next = page.getByRole("button", { name: "次の月" });
  await next.click();
  await next.click();
  await expect(next).toBeDisabled();
  await page.getByRole("button", { name: "4月まで広げる" }).click();
  await expect(page.getByRole("button", { name: /選択中 2027年1月15日/ })).toBeVisible();
  await expect(page.getByRole("status")).toHaveText("2027-01-15");
});

test("別のページから戻っても、範囲と選んだ日付が付く", async ({ page }) => {
  const selected = page.getByRole("button", { name: /選択中 2027年1月15日/ });
  await expect(selected).toBeVisible();
  const nav = page.getByRole("navigation", { name: "見本" });
  await nav.getByRole("link", { name: "button", exact: true }).click();
  await expect(selected).toHaveCount(0);
  await nav.getByRole("link", { name: "calendar", exact: true }).click();
  await expect(selected).toBeVisible();
  await expect(page.getByRole("button", { name: /1月10日/ })).toBeVisible();
  await expect(page.getByRole("button", { name: /1月9日/ })).toHaveCount(0);
});
