import { expect, test } from "@playwright/test";

test.beforeEach(({ page }) => page.goto("/checkbox", { waitUntil: "networkidle" }));

test("checkedがつながる", async ({ page }) => {
  await page.getByText("利用規約に同意する").click();
  await expect(page.getByRole("status")).toContainText('"agreed":true');
});

test("groupは選んだ値の配列になる", async ({ page }) => {
  const status = page.getByRole("status");
  const all = page.getByRole("checkbox", { name: "すべて" });
  await expect(page.getByRole("checkbox", { name: "火" })).toBeChecked();
  await expect(all).toBeChecked({ indeterminate: true });

  await page.getByRole("checkbox", { name: "月" }).check();
  await page.getByRole("checkbox", { name: "火" }).uncheck();
  await expect(status).toContainText('"selected":["月"]');

  await all.check();
  await expect(status).toContainText('"selected":["月","火","水"]');
  await expect(page.getByRole("checkbox", { name: "水" })).toBeChecked();
  await expect(all).toBeChecked();

  await all.uncheck();
  await expect(status).toContainText('"selected":[]');
  await expect(page.getByRole("checkbox", { name: "月" })).not.toBeChecked();
});

test("ラベルのエラーがチェックボックスにも付く", async ({ page }) => {
  await expect(page.getByRole("checkbox", { name: "選択肢" })).toHaveAttribute(
    "aria-invalid",
    "true",
  );
});
