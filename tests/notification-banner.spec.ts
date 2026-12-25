import { expect, test } from "@playwright/test";

test.beforeEach(({ page }) => page.goto("/notification-banner", { waitUntil: "networkidle" }));

const heading = "変更を保存しました";

test("「閉じる」で縮んで消え、openに伝わる", async ({ page }) => {
  await page.getByRole("button", { name: "閉じる" }).click();
  await expect(page.getByRole("heading", { name: heading })).toBeHidden();
  await expect(page.getByRole("status")).toHaveText("閉じている 1");
});

test("openを変えると、閉じてまた出る", async ({ page }) => {
  const toggle = page.getByRole("button", { name: "保存の結果を切り替える" });
  const banner = page.getByRole("heading", { name: heading });
  await toggle.click();
  await expect(banner).toBeHidden();
  await toggle.click();
  await expect(banner).toBeVisible();
});

test("閉じている途中でopenを戻すと、出たままになる", async ({ page }) => {
  const toggle = page.getByRole("button", { name: "保存の結果を切り替える" });
  // 動きは0.5秒足らずで終わるので、ページの中で続けて押す
  await toggle.evaluate(async (button: HTMLElement) => {
    const banner = document.querySelector(".dads-notification-banner")!;
    const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
    button.click();
    await wait(100);
    if (!banner.getAnimations().length) throw new Error("閉じる動きが始まっていない");
    button.click();
    await wait(700);
  });
  await expect(page.getByRole("heading", { name: heading })).toBeVisible();
  await expect(page.getByRole("status")).toHaveText("出ている 0");
});
