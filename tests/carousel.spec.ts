import { expect, test } from "@playwright/test";

test.beforeEach(({ page }) => page.goto("/carousel", { waitUntil: "networkidle" }));

test("次へ送ると画像が替わり、indexに伝わる", async ({ page }) => {
  const carousel = page.getByRole("region", { name: "おすすめ" });
  const main = carousel.locator("[data-js-main-images]");
  await expect(main.getByRole("img", { name: "紫の花" })).toBeVisible();
  await carousel
    .locator("[data-js-next-button], [data-js-next-slide-button]")
    .and(page.locator(":visible"))
    .first()
    .click();
  await expect(main.getByRole("img", { name: "青い花" })).toBeVisible();
  await expect(page.getByRole("status")).toHaveText("1");
});

test("indexを変えると、その画像になる", async ({ page }) => {
  await page.getByRole("button", { name: "3枚目を出す" }).click();
  await expect(
    page.locator("[data-js-main-images]").getByRole("img", { name: "赤い花" }),
  ).toBeVisible();
});

test("画像を替えると、最初の画像から作り直す", async ({ page }) => {
  const main = page.locator("[data-js-main-images]");
  await page.getByRole("button", { name: "3枚目を出す" }).click();
  await expect(main.getByRole("img", { name: "赤い花" })).toBeVisible();
  await page.getByRole("button", { name: "木の絵に替える" }).click();
  await expect(main.getByRole("img", { name: "緑の木" })).toBeVisible();
  await expect(page.getByRole("status")).toHaveText("0");
  await expect(page.getByRole("img", { name: "1枚だけ" })).toHaveCount(0);
});
