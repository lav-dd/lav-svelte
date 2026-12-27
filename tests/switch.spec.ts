import { expect, test } from "@playwright/test";

test.beforeEach(({ page }) => page.goto("/switch", { waitUntil: "networkidle" }));

test("オンとオフを切り替え、オンのときだけ送る", async ({ page }) => {
  const notify = page.getByRole("switch", { name: "メール通知" });
  const status = page.getByRole("status");
  await expect(notify).toHaveAttribute("aria-checked", "true");
  await page.getByRole("button", { name: "送信" }).click();
  await expect(status).toHaveText('true list [["notify","on"]]');

  await notify.click();
  await expect(notify).toHaveAttribute("aria-checked", "false");
  await page.getByRole("button", { name: "送信" }).click();
  await expect(status).toHaveText("false list []");
});

test("2つのモードを切り替える", async ({ page }) => {
  await page.getByRole("switch", { name: "地図" }).click();
  await expect(page.getByRole("status")).toHaveText("true map");
  await expect(page.getByRole("switch", { name: "リスト" })).toHaveAttribute("aria-checked", "false");
});
