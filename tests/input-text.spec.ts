import { expect, test } from "@playwright/test";

test.beforeEach(({ page }) => page.goto("/input-text", { waitUntil: "networkidle" }));

test("入力と変数が両方向でつながる", async ({ page }) => {
  const input = page.getByLabel("氏名");
  await expect(input).toHaveValue("山田");
  await input.fill("鈴木");
  await expect(page.getByRole("status")).toContainText('"name":"鈴木"');
  await page.getByRole("button", { name: "佐藤にする" }).click();
  await expect(input).toHaveValue("佐藤");
});

test("type=numberでは数値になる", async ({ page }) => {
  await page.getByLabel("個数").fill("12");
  await expect(page.getByRole("status")).toContainText('"count":12');
});

test("refで中のinputを操作できる", async ({ page }) => {
  await page.getByRole("button", { name: "氏名へ移動" }).click();
  await expect(page.getByLabel("氏名")).toBeFocused();
});

test("サイズで高さが変わる", async ({ page }) => {
  for (const [size, height] of [["lg", "56px"], ["md", "48px"], ["sm", "40px"]] as const) {
    await expect(page.getByLabel(size, { exact: true })).toHaveCSS("height", height);
  }
});
