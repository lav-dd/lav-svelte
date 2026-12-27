import { expect, test } from "@playwright/test";

// lav-cssのスクリプトを読み込んだあとは、カスタム要素がページにつながる前から動き始める。
// 直接開いたときとは順番が変わるので、アプリの中で移動して戻る
for (const name of ["calendar", "combobox-select", "date-picker", "file-upload"]) {
  test(`${name}: 別のページから戻ってもエラーが出ない`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });

    await page.goto(`/${name}`, { waitUntil: "networkidle" });
    const nav = page.getByRole("navigation", { name: "見本" });
    const element = page.locator(`main dads-${name}`).first();
    await page.waitForFunction((tag) => customElements.get(tag), `dads-${name}`);

    await nav.getByRole("link", { name: "button", exact: true }).click();
    await expect(element).toHaveCount(0);
    await nav.getByRole("link", { name, exact: true }).click();
    await expect(element).toBeVisible();
    expect(errors).toEqual([]);
  });
}
