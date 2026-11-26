import { test, expect } from "@playwright/test";

import { routes } from "../helpers/navigation";

test.describe("Homepage /", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(routes.home);
  });

  test("renders the page title heading", async ({ page }) => {
    await expect(
      page.getByRole("heading", {
        name: "The draft national curriculum in England",
        level: 1,
      }),
    ).toBeVisible();
  });

  test("renders subject selector heading", async ({ page }) => {
    await expect(
      page.getByRole("heading", { name: "Select a subject" }),
    ).toBeVisible();
  });

  test("renders a link to the mathematics subject", async ({ page }) => {
    await expect(
      page.getByRole("link", { name: /mathematics/i }),
    ).toBeVisible();
  });

  test("renders a link to computing subject", async ({ page }) => {
    await expect(page.getByRole("link", { name: /computing/i })).toBeVisible();
  });

  test("renders links to sciences sub-subjects", async ({ page }) => {
    await expect(page.getByRole("link", { name: /biology/i })).toBeVisible();
    await expect(page.getByRole("link", { name: /physics/i })).toBeVisible();
    await expect(page.getByRole("link", { name: /chemistry/i })).toBeVisible();
  });
});
