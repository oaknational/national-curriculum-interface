import { expect, test } from "@playwright/test";

test.describe("Terms and conditions", () => {
  test("is linked from the footer and resolves", async ({ page }) => {
    await page.goto("/");
    await page
      .locator("footer")
      .getByRole("link", { name: "Terms and conditions" })
      .click();

    await expect(page).toHaveURL(/\/terms-and-conditions$/);
    await expect(
      page.getByRole("heading", { level: 1, name: "Terms and conditions" }),
    ).toBeVisible();
  });

  test("opens every link on the page and in the footer in the same tab", async ({
    page,
  }) => {
    const response = await page.goto("/terms-and-conditions");
    expect(response?.status()).toBe(200);

    const links = page.locator("main a[href], footer a[href]");
    expect(await links.count()).toBeGreaterThan(0);
    await expect(page.locator("main a[target], footer a[target]")).toHaveCount(
      0,
    );
  });
});
