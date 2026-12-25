import { expect, test } from "@playwright/test";

test("端のページではボタンが消え、残ったほうへフォーカスが移る", async ({ page }) => {
  await page.goto("/page-navigation", { waitUntil: "networkidle" });
  const nav = page.getByRole("navigation", { name: "ページ", exact: true });
  const next = nav.getByRole("button", { name: "次のページ" });
  await expect(nav.getByRole("button", { name: "前のページ" })).toHaveCount(0);
  await next.click();
  await expect(nav).toContainText("2 / 3");
  await next.click();
  await expect(page.getByRole("status")).toHaveText("3ページ目");
  await expect(next).toHaveCount(0);
  await expect(nav.getByRole("button", { name: "前のページ" })).toBeFocused();
});
