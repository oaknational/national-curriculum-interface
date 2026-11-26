import { expect, test } from "@playwright/test";

test.describe("Accessibility statement", () => {
  test("/accessibility renders the statement", async ({ page }) => {
    const response = await page.goto("/accessibility");

    expect(response?.status()).toBe(200);
    await expect(
      page.getByRole("heading", { level: 1, name: "Accessibility statement" }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { level: 2, name: "Introduction" }),
    ).toBeVisible();
  });

  test("links open in the same tab", async ({ page }) => {
    await page.goto("/accessibility");

    const links = page.locator("main a[target='_blank']");
    await expect(links).toHaveCount(0);
  });
});
