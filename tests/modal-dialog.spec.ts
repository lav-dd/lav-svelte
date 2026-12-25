import { expect, test } from "@playwright/test";

test.beforeEach(({ page }) => page.goto("/modal-dialog", { waitUntil: "networkidle" }));

test("開くと見出しにフォーカスが移り、閉じるとボタンに戻る", async ({ page }) => {
  const opener = page.getByRole("button", { name: "下書きを削除" });
  await opener.click();
  const dialog = page.getByRole("dialog", { name: "下書きを削除しますか？" });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole("heading")).toBeFocused();

  await dialog.getByRole("button", { name: "キャンセル" }).click();
  await expect(dialog).toBeHidden();
  await expect(opener).toBeFocused();
  await expect(page.getByRole("status")).toHaveText("1");
});

for (const how of ["Escキー", "閉じるボタン"]) {
  test(`${how}で、動きが終わってから閉じる`, async ({ page }) => {
    await page.getByRole("button", { name: "下書きを削除" }).click();
    const dialog = page.getByRole("dialog");
    await expect(dialog.getByRole("heading")).toBeFocused();
    if (how === "Escキー") await page.keyboard.press("Escape");
    else await dialog.getByRole("button", { name: "閉じる" }).click();
    // 動いている間は開いたまま
    await expect(page.locator("dialog[open][data-closing]")).toHaveCount(1);
    await expect(dialog).toBeHidden();
    await expect(page.getByRole("status")).toHaveText("1");
  });
}

test("閉じている途中で開き直すと、開いたままになる", async ({ page }) => {
  const opener = page.getByRole("button", { name: "下書きを削除" });
  await opener.click();
  const dialog = page.getByRole("dialog");
  await dialog.getByRole("button", { name: "キャンセル" }).click();
  await expect(page.locator("dialog[data-closing]")).toHaveCount(1);
  await opener.dispatchEvent("click");
  await expect(page.locator("dialog[data-closing]")).toHaveCount(0);
  await expect(dialog).toBeVisible();
  await expect(page.getByRole("status")).toHaveText("0");

  await dialog.getByRole("button", { name: "キャンセル" }).click();
  await expect(dialog).toBeHidden();
});

test("中のファイル選択を取り消しても閉じない", async ({ page }) => {
  await page.getByRole("button", { name: "下書きを削除" }).click();
  const input = page.getByLabel("添付ファイル");
  await input.evaluate((node) => node.dispatchEvent(new Event("cancel", { bubbles: true })));
  await expect(page.locator("dialog[data-closing]")).toHaveCount(0);
  await expect(page.getByRole("dialog")).toBeVisible();
});

test("scroll=innerでは、本文だけがスクロールする", async ({ page }) => {
  await page.setViewportSize({ width: 800, height: 400 });
  await page.getByRole("button", { name: "利用規約を読む" }).click();
  const area = page.getByRole("dialog").locator(".dads-modal-dialog__scroll-area");
  expect(await area.evaluate((node) => node.scrollHeight > node.clientHeight)).toBe(true);
  await expect(page.getByRole("button", { name: "同意する" })).toBeInViewport();
});
