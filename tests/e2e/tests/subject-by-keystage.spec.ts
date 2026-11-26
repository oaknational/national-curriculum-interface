import { test, expect } from "@playwright/test";

import { routes } from "../helpers/navigation";
import {
  MATHEMATICS_SLUG,
  COMPUTING_SLUG,
  COMPUTING_STRAND_SLUG,
  KS3_SLUG,
  YEAR2_SLUG,
  subStrandsForStrand,
} from "../fixtures/mock-data";

test.describe("Subject by-keystage routes", () => {
  test.describe("redirect", () => {
    test("redirects /by-keystage to /by-keystage/overview", async ({
      page,
    }) => {
      await page.goto(routes.byKeystageRedirect(MATHEMATICS_SLUG));
      await expect(page).toHaveURL(
        new RegExp(`/subjects/${MATHEMATICS_SLUG}/by-keystage/overview`),
      );
    });

    test("redirects computing /by-keystage to overview", async ({ page }) => {
      await page.goto(routes.byKeystageRedirect(COMPUTING_SLUG));
      await expect(page).toHaveURL(
        new RegExp(`/subjects/${COMPUTING_SLUG}/by-keystage/overview`),
      );
    });
  });

  test.describe("overview page", () => {
    test("links to strands from the page and Contents navigation", async ({
      page,
    }) => {
      await page.goto(routes.byKeystage(COMPUTING_SLUG));

      const strandSection = page
        .getByRole("heading", { name: "Strands", level: 3 })
        .locator("..");
      await expect(
        strandSection.getByRole("link", { name: "Computer science" }),
      ).toHaveAttribute(
        "href",
        routes.byStrand(COMPUTING_SLUG, COMPUTING_STRAND_SLUG),
      );
      await expect(
        page
          .getByRole("navigation", { name: "Contents" })
          .getByRole("link", { name: "Strands" }),
      ).toHaveAttribute("href", "#strands");
    });

    test("renders Overview heading for mathematics", async ({ page }) => {
      await page.goto(routes.byKeystage(MATHEMATICS_SLUG));
      await expect(
        page.getByRole("heading", { name: "Overview" }),
      ).toBeVisible();
    });

    test("renders subject name on overview page", async ({ page }) => {
      await page.goto(routes.byKeystage(MATHEMATICS_SLUG));
      await expect(
        page.getByRole("heading", { name: "Mathematics" }),
      ).toBeVisible();
    });

    test("renders Contents side navigation on overview page", async ({
      page,
    }) => {
      await page.goto(routes.byKeystage(MATHEMATICS_SLUG));
      await expect(
        page.getByRole("navigation", { name: "Contents" }),
      ).toBeVisible();
    });

    test("shows the active key-stage tab and uses tabs to navigate", async ({
      page,
    }) => {
      await page.goto(routes.byKeystage(MATHEMATICS_SLUG, KS3_SLUG));

      const tabs = page.getByRole("navigation", {
        name: "Key stages and year groups",
      });
      await expect(
        tabs.getByRole("link", { name: "Key stage 3" }),
      ).toHaveAttribute("aria-current", "page");

      await tabs.getByRole("link", { name: "Overview" }).click();
      await expect(page).toHaveURL(routes.byKeystage(MATHEMATICS_SLUG));
      await expect(
        tabs.getByRole("link", { name: "Overview" }),
      ).toHaveAttribute("aria-current", "page");
    });

    test("links to the strand overview below the side navigation", async ({
      page,
    }) => {
      await page.goto(routes.byKeystage(MATHEMATICS_SLUG));

      await expect(
        page.getByRole("link", { name: "View by strands" }),
      ).toHaveAttribute(
        "href",
        `/subjects/${MATHEMATICS_SLUG}/by-strand/overview`,
      );
      await expect(
        page.getByText("Understand how learning progresses over time"),
      ).toBeVisible();
    });
  });

  test.describe("keystage detail page", () => {
    test("renders strand names for mathematics ks3", async ({ page }) => {
      await page.goto(routes.byKeystage(MATHEMATICS_SLUG, KS3_SLUG));
      // Mathematics strands include Number and Algebra
      await expect(
        page.getByRole("heading", { name: "Number" }).first(),
      ).toBeVisible();
      await expect(
        page.getByRole("heading", { name: "Algebra" }).first(),
      ).toBeVisible();
    });

    test("renders side navigation on keystage detail page", async ({
      page,
    }) => {
      await page.goto(routes.byKeystage(MATHEMATICS_SLUG, KS3_SLUG));
      await expect(
        page.getByRole("navigation", { name: "Strands" }),
      ).toBeVisible();
    });

    test("renders sub-strand links in the Number side nav for ks3", async ({
      page,
    }) => {
      await page.goto(routes.byKeystage(MATHEMATICS_SLUG, KS3_SLUG));
      const numberNav = page.getByRole("navigation", { name: "Strands" });
      for (const subStrand of subStrandsForStrand("number")) {
        await expect(
          numberNav.getByRole("link", { name: subStrand.name }),
        ).toBeVisible();
      }
    });
  });

  test.describe("maths", () => {
    test("renders maths, not raw TeX", async ({ page }) => {
      // A `$$` token missing from the server-rendered map shows as source TeX.
      await page.goto(routes.byKeystage(MATHEMATICS_SLUG, YEAR2_SLUG));

      const math = page.locator(".math[aria-hidden='true']").first();
      await expect(math).toBeVisible();
      await expect(math.locator("svg[focusable='false']")).toBeAttached();
      // Its spoken form follows it as visually hidden text.
      await expect(math.locator("xpath=following-sibling::*[1]")).toHaveText(
        /\S/,
      );
      await expect(page.getByText("$$")).toHaveCount(0);
    });
  });
});
