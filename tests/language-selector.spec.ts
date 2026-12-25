import { expect, test } from "@playwright/test";

test("今の言語に印が付き、ほかの言語へ移動できる", async ({ page }) => {
  await page.goto("/language-selector", { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "Language" }).click();
  await expect(page.getByRole("link", { name: "日本語" })).toHaveAttribute("aria-current", "true");
  await page.getByRole("link", { name: "English" }).click();
  await expect(page).toHaveURL("/language-selector?en");
  await expect(page.getByRole("link", { name: "English" })).toBeHidden();
});
