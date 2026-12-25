import { expect, test } from "@playwright/test";

test("読んでいる見出しに印が付く", async ({ page }) => {
  await page.goto("/toc", { waitUntil: "networkidle" });
  const toc = page.getByRole("navigation", { name: "このページの内容" });
  await expect(toc.getByRole("link", { name: "注文について" })).toHaveAttribute(
    "aria-current",
    "true",
  );
  await toc.getByRole("link", { name: "返品について" }).click();
  await expect(toc.getByRole("link", { name: "返品について" })).toHaveAttribute(
    "aria-current",
    "true",
  );
});
