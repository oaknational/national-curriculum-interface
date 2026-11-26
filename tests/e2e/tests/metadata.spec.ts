import { test, expect, type Page } from "@playwright/test";

import { routes } from "../helpers/navigation";
import {
  ART_SLUG,
  COMPUTING_SLUG,
  COMPUTING_STRAND_SLUG,
  KS3_SLUG,
  MATHEMATICS_SLUG,
} from "../fixtures/mock-data";

async function canonicalPath(page: Page) {
  const href = await page
    .locator('head link[rel="canonical"]')
    .getAttribute("href");
  return href ? new URL(href).pathname : null;
}

async function ogUrlPath(page: Page) {
  const content = await page
    .locator('head meta[property="og:url"]')
    .getAttribute("content");
  return content ? new URL(content).pathname : null;
}

test.describe("Page metadata", () => {
  test("homepage title matches its heading and has a canonical link", async ({
    page,
  }) => {
    await page.goto(routes.home);
    await expect(page).toHaveTitle(
      "The draft national curriculum in England - Digital national curriculum",
    );
    expect(await canonicalPath(page)).toBe("/");
  });

  test("subject overview title and canonical follow the Subject: Page pattern", async ({
    page,
  }) => {
    await page.goto(routes.byKeystage(ART_SLUG));
    await expect(page).toHaveTitle(
      "Art and design: Overview - Digital national curriculum",
    );
    expect(await canonicalPath(page)).toBe(routes.byKeystage(ART_SLUG));

    await page.goto(routes.byStrand(COMPUTING_SLUG));
    await expect(page).toHaveTitle(
      "Computing: Overview - Digital national curriculum",
    );
    expect(await canonicalPath(page)).toBe(routes.byStrand(COMPUTING_SLUG));
  });

  test("by-keystage detail page title includes the key stage label", async ({
    page,
  }) => {
    await page.goto(routes.byKeystage(MATHEMATICS_SLUG, KS3_SLUG));
    await expect(page).toHaveTitle(
      "Mathematics: Key stage 3 - Digital national curriculum",
    );
    expect(await canonicalPath(page)).toBe(
      routes.byKeystage(MATHEMATICS_SLUG, KS3_SLUG),
    );
  });

  test("by-strand detail page title includes the strand name", async ({
    page,
  }) => {
    await page.goto(routes.byStrand(COMPUTING_SLUG, COMPUTING_STRAND_SLUG));
    await expect(page).toHaveTitle(
      "Computing: Computer science - Digital national curriculum",
    );
    expect(await canonicalPath(page)).toBe(
      routes.byStrand(COMPUTING_SLUG, COMPUTING_STRAND_SLUG),
    );
  });

  test("glossary page title and canonical", async ({ page }) => {
    await page.goto("/subjects/english/glossary");
    await expect(page).toHaveTitle(
      "English: Glossary - Digital national curriculum",
    );
    expect(await canonicalPath(page)).toBe("/subjects/english/glossary");
  });

  for (const path of [
    "/accessibility",
    "/cookie-policy",
    "/privacy-policy",
    "/terms-and-conditions",
  ]) {
    test(`${path} has a matching canonical link`, async ({ page }) => {
      await page.goto(path);
      expect(await canonicalPath(page)).toBe(path);
    });
  }

  test("homepage carries openGraph metadata", async ({ page }) => {
    await page.goto(routes.home);
    await expect(
      page.locator('head meta[property="og:title"]'),
    ).toHaveAttribute(
      "content",
      "The draft national curriculum in England - Digital national curriculum",
    );
    await expect(
      page.locator('head meta[property="og:site_name"]'),
    ).toHaveAttribute("content", "Digital national curriculum");
    await expect(page.locator('head meta[property="og:type"]')).toHaveAttribute(
      "content",
      "website",
    );
    await expect(
      page.locator('head meta[property="og:locale"]'),
    ).toHaveAttribute("content", "en_GB");
    expect(await ogUrlPath(page)).toBe("/");
  });

  test("subject overview og:url matches its own canonical, not the homepage's", async ({
    page,
  }) => {
    await page.goto(routes.byKeystage(ART_SLUG));
    expect(await ogUrlPath(page)).toBe(routes.byKeystage(ART_SLUG));
  });
});
