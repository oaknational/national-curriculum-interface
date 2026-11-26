import { test, expect } from "@playwright/test";

import { routes } from "../helpers/navigation";
import {
  ART_SLUG,
  ART_UNSPLIT_STRAND_SLUG,
  COMPUTING_SLUG,
  COMPUTING_STRAND_SLUG,
  contentDescriptorForSubStrandAndKeyStage,
  subStrandBySlug,
  subStrandsForStrand,
} from "../fixtures/mock-data";

test.describe("Subject by-strand routes", () => {
  test.describe("redirect", () => {
    test("redirects /by-strand to /by-strand/overview", async ({ page }) => {
      await page.goto(routes.byStrandRedirect(COMPUTING_SLUG));
      await expect(page).toHaveURL(
        new RegExp(`/subjects/${COMPUTING_SLUG}/by-strand/overview`),
      );
    });
  });

  test.describe("overview page", () => {
    test("links to strands from the page and Contents navigation", async ({
      page,
    }) => {
      await page.goto(routes.byStrand(COMPUTING_SLUG));

      const strandLink = page
        .getByRole("heading", { name: "Strands", level: 3 })
        .locator("..")
        .getByRole("link", { name: "Computer science" });
      await expect(strandLink).toHaveAttribute(
        "href",
        routes.byStrand(COMPUTING_SLUG, COMPUTING_STRAND_SLUG),
      );
      await expect(
        page
          .getByRole("navigation", { name: "Contents" })
          .getByRole("link", { name: "Strands" }),
      ).toHaveAttribute("href", "#strands");
    });

    test("renders Overview heading", async ({ page }) => {
      await page.goto(routes.byStrand(COMPUTING_SLUG));
      await expect(
        page.getByRole("heading", { name: "Overview" }),
      ).toBeVisible();
    });

    test("renders subject name on overview page", async ({ page }) => {
      await page.goto(routes.byStrand(COMPUTING_SLUG));
      await expect(
        page.getByRole("heading", { name: "Computing" }),
      ).toBeVisible();
    });

    test("renders Contents side navigation on overview page", async ({
      page,
    }) => {
      await page.goto(routes.byStrand(COMPUTING_SLUG));
      await expect(
        page.getByRole("navigation", { name: "Contents" }),
      ).toBeVisible();
    });

    test("shows the active overview tab", async ({ page }) => {
      await page.goto(routes.byStrand(COMPUTING_SLUG));

      const tabs = page.getByRole("navigation", { name: "Strands" });
      await expect(
        tabs.getByRole("link", { name: "Overview" }),
      ).toHaveAttribute("aria-current", "page");
    });

    test("links to the subject overview below the side navigation", async ({
      page,
    }) => {
      await page.goto(routes.byStrand(COMPUTING_SLUG));

      await expect(
        page.getByRole("link", { name: "View by key stage" }),
      ).toHaveAttribute(
        "href",
        `/subjects/${COMPUTING_SLUG}/by-keystage/overview`,
      );
      await expect(
        page.getByText("Find what to teach for a key stage"),
      ).toBeVisible();
    });
  });

  test.describe("strand detail page", () => {
    test("renders the strand name in the layout", async ({ page }) => {
      await page.goto(routes.byStrand(COMPUTING_SLUG, COMPUTING_STRAND_SLUG));
      await expect(
        page.getByRole("heading", { name: "Computer science" }),
      ).toBeVisible();
    });

    test("renders side navigation with year/keystage entries", async ({
      page,
    }) => {
      await page.goto(routes.byStrand(COMPUTING_SLUG, COMPUTING_STRAND_SLUG));
      await expect(
        page.getByRole("navigation", { name: "Secondary" }),
      ).toBeVisible();
    });

    test("renders SubStrandFilter component", async ({ page }) => {
      await page.goto(routes.byStrand(COMPUTING_SLUG, COMPUTING_STRAND_SLUG));
      // SubStrandFilter renders sub-strand names as radio buttons
      await expect(
        page.getByRole("radio", { name: "Algorithms" }),
      ).toBeVisible();
      await expect(page.getByRole("radio", { name: "All" })).toBeVisible();
    });

    test("hides SubStrandFilter when there are no sub-strands to filter by", async ({
      page,
    }) => {
      await page.goto(routes.byStrand(ART_SLUG, ART_UNSPLIT_STRAND_SLUG));
      await expect(
        page.getByRole("heading", { name: "Exploring", level: 2 }),
      ).toBeVisible();
      await expect(page.getByRole("radio", { name: "All" })).toHaveCount(0);
    });

    test("filters content by sub-strand when ?subStrand param is set", async ({
      page,
    }) => {
      const algorithms = subStrandBySlug("algorithms");
      const descriptor = contentDescriptorForSubStrandAndKeyStage(
        algorithms.slug,
        "ks1",
      );
      const otherSubStrands = subStrandsForStrand(COMPUTING_STRAND_SLUG).filter(
        (s) => s.slug !== algorithms.slug,
      );

      await page.goto(
        `${routes.byStrand(COMPUTING_SLUG, COMPUTING_STRAND_SLUG)}?subStrand=${algorithms.slug}`,
      );

      await expect(
        page.getByRole("heading", { name: algorithms.name, level: 4 }).first(),
      ).toBeVisible();
      await expect(page.getByText(descriptor.name).first()).toBeVisible();

      for (const other of otherSubStrands) {
        await expect(
          page.getByRole("heading", { name: other.name, level: 4 }),
        ).toHaveCount(0);
      }
    });
  });
});
