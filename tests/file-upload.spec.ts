import { expect, test } from "@playwright/test";

test.beforeEach(({ page }) => page.goto("/file-upload", { waitUntil: "networkidle" }));

const file = (name: string) => ({ name, mimeType: "", buffer: Buffer.from("lav") });

test("ファイルを足し、外す", async ({ page }) => {
  const status = page.getByRole("status");
  const input = page.locator('.dads-file-upload__input[name="attachment"]');
  await expect(page.getByText("選択中：2個、2.6MB")).toBeVisible();

  await input.setInputFiles([file("a.png")]);
  await expect(status).toContainText('"files":["a.png"]');
  await expect(status).toContainText('"invalid":false');

  await page.getByRole("button", { name: "解除 領収書_12月.pdf" }).click();
  await expect(status).toContainText('"existing":["商品の写真.jpg"]');
  await expect(status).toContainText('"files":["a.png"]');

  await page.getByRole("button", { name: "選び直す" }).click();
  await expect(status).toContainText('"files":[]');
  await expect(page.locator('.dads-file-upload__file-name:text("a.png")')).toHaveCount(0);
  await expect(page.getByText("選択中：1個、1.8MB")).toBeVisible();
});

test("種類と数を確かめる", async ({ page }) => {
  const input = page.locator('.dads-file-upload__input[name="attachment"]');
  await input.setInputFiles([file("a.txt"), file("b.png")]);
  await expect(page.getByRole("status")).toContainText('"invalid":true');
  await expect(page.getByText("＊許可されていないファイル形式です。")).toBeVisible();
  await expect(page.getByText("＊選択できるファイル数が上限を超過しています。")).toBeVisible();
});

test("ボタンの名前と説明が付く", async ({ page }) => {
  const button = page.getByRole("button", { name: "添付ファイル 任意 ファイルを選択" });
  await expect(button).toHaveAccessibleDescription(/JPEG、PNG、PDF。3ファイルまで/);
});
