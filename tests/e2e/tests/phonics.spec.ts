import { test, expect } from "@playwright/test";

import { routes } from "../helpers/navigation";

const LANGUAGES_SLUG = "languages";
const PHONICS_STRAND_SLUG = "phonics";

test.describe("Languages phonics", () => {
  test("the strand page shows the banner and one KS2-3 section of tables", async ({
    page,
  }) => {
    await page.goto(routes.byStrand(LANGUAGES_SLUG, PHONICS_STRAND_SLUG));

    await expect(
      page.getByText(
        "To achieve this, teachers should teach phonics alongside the other statutory content for their chosen language at each key stage.",
      ),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Key stages 2-3", level: 3 }),
    ).toHaveCount(1);
    await expect(
      page.getByRole("region", { name: "Vowels phonics table", exact: true }),
    ).toBeVisible();
    await expect(
      page.getByRole("rowheader", {
        name: /^\/i\/\s*Synthetic phonics row 1\./,
      }),
    ).toHaveCount(1);
  });

  for (const keyStage of ["ks2", "ks3"]) {
    test(`the ${keyStage} view includes the phonics tables`, async ({
      page,
    }) => {
      await page.goto(routes.byKeystage(LANGUAGES_SLUG, keyStage));

      await expect(
        page.getByRole("region", { name: "Vowels phonics table", exact: true }),
      ).toBeVisible();
    });
  }

  test("there is no separate KS2-3 key-stage tab", async ({ page }) => {
    await page.goto(routes.byKeystage(LANGUAGES_SLUG));

    await expect(
      page.getByRole("link", { name: "Key stage 2", exact: true }),
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: "Key stages 2-3" }),
    ).toHaveCount(0);
  });

  test("the table scrolls sideways on a phone", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 800 });
    await page.goto(routes.byStrand(LANGUAGES_SLUG, PHONICS_STRAND_SLUG));

    const region = page.getByRole("region", {
      name: "Vowels phonics table",
      exact: true,
    });
    await expect(region).toBeVisible();
    // The table scrolls in its own region, not the page. Poll and measure both
    // together: hydration swaps the static HTML, so a one-off read may hit a
    // detached copy.
    await expect
      .poll(() =>
        region.evaluate((el) => ({
          scrolls: el.scrollWidth > el.clientWidth,
          fitsScreen: el.getBoundingClientRect().right <= 375,
        })),
      )
      .toEqual({ scrolls: true, fitsScreen: true });
  });

  test("a scroll bar above the table follows it as it scrolls on a phone", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 800 });
    await page.goto(
      `${routes.byStrand(LANGUAGES_SLUG, PHONICS_STRAND_SLUG)}?subStrand=vowels`,
    );

    const region = page.getByRole("region", {
      name: "Vowels phonics table",
      exact: true,
    });
    const thumb = page.getByTestId("scroll-indicator-thumb");
    await expect(thumb).toBeVisible();
    const start = (await thumb.boundingBox())!;
    expect(start.width).toBe(95);
    expect(start.height).toBe(7);

    await region.evaluate((el) => el.scrollTo({ left: el.scrollWidth }));

    await expect
      .poll(async () => (await thumb.boundingBox())!.x)
      .toBeGreaterThan(start.x);
  });

  test("there is no scroll bar when the table fits", async ({ page }) => {
    await page.goto(
      `${routes.byStrand(LANGUAGES_SLUG, PHONICS_STRAND_SLUG)}?subStrand=vowels`,
    );

    await expect(
      page.getByRole("region", { name: "Vowels phonics table", exact: true }),
    ).toBeVisible();
    await expect(page.getByTestId("scroll-indicator")).toHaveCount(0);
  });
});
