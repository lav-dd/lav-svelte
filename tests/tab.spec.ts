import { expect, test } from "@playwright/test";

test.beforeEach(({ page }) => page.goto("/tab", { waitUntil: "networkidle" }));

test("押すとパネルが替わり、selectedに伝わる", async ({ page }) => {
  const tabs = page.getByRole("tablist", { name: "料金プラン" });
  await tabs.getByRole("tab", { name: "支払い方法" }).click();
  await expect(page.getByRole("tabpanel", { name: "支払い方法" })).toBeVisible();
  await expect(page.getByRole("tabpanel", { name: "料金" }).first()).toContainText("月額800円");
  await expect(page.getByRole("status")).toHaveText("payment");

  await page.getByRole("button", { name: "解約を開く" }).click();
  await expect(tabs.getByRole("tab", { name: "解約" })).toHaveAttribute("aria-selected", "true");
});

test("印が前のタブから滑る", async ({ page }) => {
  const tab = page.getByRole("tab", { name: "支払い方法" }).first();
  await tab.click();
  const count = () =>
    tab.evaluate(
      (node) =>
        node
          .getAnimations({ subtree: true })
          .filter((animation) => !(animation instanceof CSSTransition)).length,
    );
  await expect.poll(count).toBeGreaterThan(0);
});

test("矢印キーで切り替わり、端で折り返す", async ({ page }) => {
  const tabs = page.getByRole("tablist", { name: "料金プラン" });
  await tabs.getByRole("tab", { name: "料金" }).press("ArrowLeft");
  await expect(tabs.getByRole("tab", { name: "解約" })).toBeFocused();
  await expect(page.getByRole("status")).toHaveText("cancel");
  await page.keyboard.press("Home");
  await expect(page.getByRole("status")).toHaveText("price");
});

test("manualでは、Enterを押すまで切り替わらない", async ({ page }) => {
  const tabs = page.getByRole("tablist", { name: "左に並べたプラン" });
  await tabs.getByRole("tab", { name: "料金" }).press("ArrowDown");
  const next = tabs.getByRole("tab", { name: "支払い方法" });
  await expect(next).toBeFocused();
  await expect(next).toHaveAttribute("aria-selected", "false");
  await page.keyboard.press("Enter");
  await expect(next).toHaveAttribute("aria-selected", "true");
});

test("keysがtabだと、Tabキーで移り、切り替えるとパネルの見出しに移る", async ({ page }) => {
  const tabs = page.getByRole("list", { name: "Tabキーで移動するプラン" });
  const root = page.locator(".dads-tab", { has: tabs });
  await tabs.getByRole("link", { name: "料金" }).focus();
  await page.keyboard.press("Tab");
  const next = tabs.getByRole("link", { name: "支払い方法" });
  await expect(next).toBeFocused();
  await expect(next).not.toHaveAttribute("aria-current");

  await page.keyboard.press("Enter");
  await expect(next).toHaveAttribute("aria-current", "true");
  await expect(root.getByRole("heading", { name: "支払い方法", level: 2 })).toBeFocused();
  await expect(root.getByText("クレジットカードと口座振替")).toBeVisible();
  await expect(root.getByText("月額800円")).toBeHidden();
  expect(new URL(page.url()).hash).toBe("");
});
