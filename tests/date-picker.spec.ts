import { expect, test } from "@playwright/test";

test.beforeEach(({ page }) => page.goto("/date-picker", { waitUntil: "networkidle" }));

test("入力した日付が変数に入る。ない日付はエラーになる", async ({ page }) => {
  const group = page.getByRole("group", { name: "配送希望日" });
  const status = page.getByRole("status");
  await expect(group.getByRole("textbox", { name: "年" })).toHaveValue("2027");

  await group.getByLabel("月", { exact: true }).fill("2");
  await expect(status).toContainText('"value":"2027-02-15"');
  await group.getByLabel("日", { exact: true }).fill("30");
  await expect(status).toContainText('"value":""');
  await expect(group.getByText("正しい日付を入力してください")).toBeVisible();
  await expect(group.getByLabel("日", { exact: true })).toHaveValue("30");
  await group.getByLabel("日", { exact: true }).fill("3");
  await expect(status).toContainText('"value":"2027-02-03"');
  await expect(group.getByText("正しい日付を入力してください")).toHaveCount(0);
  await expect(page.locator('input[name="delivery"]')).toHaveValue("2027-02-03");
});

test("カレンダーから選ぶ", async ({ page }) => {
  const group = page.getByRole("group", { name: "配送希望日" });
  const open = group.getByRole("button", { name: "カレンダー" });
  await open.click();
  await expect(group.getByRole("button", { name: /選択中 2027年1月15日/ })).toBeFocused();
  await group.getByRole("button", { name: "次の月" }).click();
  await group.getByRole("button", { name: /2月8日/ }).click();
  await expect(group.getByRole("dialog")).toBeHidden();
  await expect(group.getByLabel("月", { exact: true })).toHaveValue("02");
  await expect(page.getByRole("status")).toContainText('"value":"2027-02-08"');

  await open.click();
  await group.getByRole("button", { name: "削除" }).click();
  await expect(group.getByRole("textbox", { name: "年" })).toHaveValue("");
  await expect(page.getByRole("status")).toContainText('"value":""');
});

test("変数を変えると入力欄も変わる", async ({ page }) => {
  await page.getByRole("button", { name: "3月1日にする" }).click();
  const group = page.getByRole("group", { name: "配送希望日" });
  await expect(group.getByLabel("月", { exact: true })).toHaveValue("03");
  await expect(group.getByLabel("日", { exact: true })).toHaveValue("01");
});

test("3つに分けた枠で入力する", async ({ page }) => {
  const group = page.getByRole("group", { name: "生年月日" });
  await group.getByRole("textbox", { name: "年" }).fill("1990");
  await group.getByLabel("月", { exact: true }).fill("4");
  await group.getByLabel("日", { exact: true }).fill("5");
  await expect(page.getByRole("status")).toContainText('"birthday":"1990-04-05"');
});
