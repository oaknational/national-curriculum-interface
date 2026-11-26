import { test, expect, Page } from "@playwright/test";

async function expectNotFoundPage(page: Page, path: string) {
  const response = await page.goto(path);

  expect(response?.status(), `${path} should return HTTP 404`).toBe(404);
  await expect(page.getByText(/page not found/i)).toBeVisible();
}

test.describe("Not found routes", () => {
  test("invalid base route", async ({ page }) => {
    await expectNotFoundPage(page, "/non-existing-route");
  });

  test("removed contact page", async ({ page }) => {
    await expectNotFoundPage(page, "/contact");
  });

  test("removed terms of service page", async ({ page }) => {
    await expectNotFoundPage(page, "/terms-of-service");
  });

  test("invalid subject", async ({ page }) => {
    await expectNotFoundPage(
      page,
      "/subjects/non-existing-subject/by-keystage/overview",
    );
  });

  test("invalid view type for subject", async ({ page }) => {
    await expectNotFoundPage(
      page,
      "/subjects/computing/non-existing-view-type/ks1",
    );
  });

  test("invalid key stage for subject", async ({ page }) => {
    await expectNotFoundPage(
      page,
      "/subjects/computing/by-keystage/non-existing-keystage",
    );
  });

  test("invalid strand for subject", async ({ page }) => {
    await expectNotFoundPage(
      page,
      "/subjects/english/by-strand/non-existing-strand",
    );
  });
});
