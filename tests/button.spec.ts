import { expect, test } from "@playwright/test";

test.beforeEach(({ page }) => page.goto("/button", { waitUntil: "networkidle" }));

test("lav-cssの見た目になる", async ({ page }) => {
  const button = page.getByRole("button", { name: "増やす" });
  await expect(button).toHaveCSS("background-color", "rgb(109, 63, 217)");
  await expect(button).toHaveAttribute("type", "button");
});

test("押すとonclickが動く", async ({ page }) => {
  await page.getByRole("button", { name: "増やす" }).click();
  await expect(page.getByRole("status")).toHaveText("1");
});

test("hrefを渡すとリンクになる", async ({ page }) => {
  const link = page.getByRole("link", { name: "一覧へ" });
  await expect(link).toHaveClass("dads-button my-link");
  await link.click();
  await expect(page).toHaveURL("/");
});

test("無効のリンクは移動しない", async ({ page }) => {
  const link = page.getByRole("link", { name: "無効のリンク" });
  await expect(link).toBeDisabled();
  await expect(link).not.toHaveAttribute("href");
});
