import { expect, test } from "@playwright/test";

test.beforeEach(({ page }) => page.goto("/form-control-label", { waitUntil: "networkidle" }));

test("ラベル、補足、エラーが入力欄と結び付く", async ({ page }) => {
  const input = page.getByLabel("氏名");
  await expect(input).toHaveAccessibleDescription("本人確認書類と同じ表記で入力してください。");
  await expect(input).not.toHaveAttribute("aria-invalid");

  await page.getByRole("button", { name: "エラーを切り替える" }).click();
  await expect(input).toHaveAttribute("aria-invalid", "true");
  await expect(input).toHaveAccessibleDescription(
    "＊氏名を入力してください。 本人確認書類と同じ表記で入力してください。",
  );
});

test("入力欄のidを決められる", async ({ page }) => {
  await expect(page.getByLabel("会員番号")).toHaveId("member");
});

test("groupを付けるとfieldsetになる", async ({ page }) => {
  const group = page.getByRole("group", { name: "プラン" });
  await expect(group).toHaveAccessibleDescription("あとから変えられます。");
  await expect(group.getByRole("radio")).toHaveCount(2);
});
