import { expect, test } from "@playwright/test";

test("続きがある側に影が出る", async ({ page }) => {
  await page.goto("/scroll-shadow", { waitUntil: "networkidle" });
  const area = page.locator("dads-scroll-shadow");
  await expect(area.locator(".dads-scroll-shadow__right")).toHaveCSS("opacity", "1");
  await area.evaluate((node) => node.scrollTo(node.scrollWidth, 0));
  await expect(area.locator(".dads-scroll-shadow__left")).toHaveCSS("opacity", "1");
  await expect(area.locator(".dads-scroll-shadow__right")).toHaveCSS("opacity", "0");
});

test("ダークモードでは、背景より明るい影になる", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/scroll-shadow", { waitUntil: "networkidle" });
  await expect(page.locator(".dads-scroll-shadow__right")).toHaveCSS(
    "background-image",
    /rgba\(196, 176, 255, 0\.4\)/,
  );
});
