import { test, expect, type Locator, type Page } from "@playwright/test";

import { routes } from "../helpers/navigation";
import {
  ART_DESCRIPTOR_SLUG,
  ART_SLUG,
  KS3_SLUG,
  MATHEMATICS_SLUG,
} from "../fixtures/mock-data";

// The last substrand on key stage 3 maths, so reaching it takes a long scroll.
const SECTION_ID = "statistics-interpreting-data";
const SECTION_NAME = "Interpreting data";

function navLink(page: Page, name: string) {
  return page
    .getByRole("navigation", { name: "Strands" })
    .getByRole("link", { name, exact: true });
}

/**
 * Whether the section's top is near the top of the viewport and not hidden
 * under the sticky header.
 */
function isAtTop(section: Locator) {
  return section.evaluate((el) => {
    const { top, left, width } = el.getBoundingClientRect();
    const atTop = el.ownerDocument.elementFromPoint(left + width / 2, top + 4);
    return top < innerHeight * 0.4 && !!atTop && el.contains(atTop);
  });
}

test.describe("Section links", () => {
  test("a sidebar link clicked straight after load scrolls to its section and marks it current", async ({
    page,
  }) => {
    await page.goto(routes.byKeystage(MATHEMATICS_SLUG, KS3_SLUG));
    // The bug needed a hydrated page: its sticky title shrinking mid-scroll
    // pulled the page back to the first section.
    await page.waitForLoadState("networkidle");

    await navLink(page, SECTION_NAME).click();

    await expect.poll(() => isAtTop(page.locator(`#${SECTION_ID}`))).toBe(true);
    await expect(page).toHaveURL(new RegExp(`#${SECTION_ID}$`));
    await expect(navLink(page, SECTION_NAME)).toHaveAttribute(
      "aria-current",
      "true",
    );
  });

  test("a pasted link to a section lands on it and marks it current", async ({
    page,
  }) => {
    await page.goto(
      `${routes.byKeystage(MATHEMATICS_SLUG, KS3_SLUG)}#${SECTION_ID}`,
    );

    await expect.poll(() => isAtTop(page.locator(`#${SECTION_ID}`))).toBe(true);
    await expect(page).toHaveURL(new RegExp(`#${SECTION_ID}$`));
    await expect(navLink(page, SECTION_NAME)).toHaveAttribute(
      "aria-current",
      "true",
    );
  });

  test("a pasted descriptor link opens over its section, and closing focuses its link", async ({
    page,
    context,
  }) => {
    const descriptorUrl = routes.byKeystageDescriptor(
      ART_SLUG,
      KS3_SLUG,
      ART_DESCRIPTOR_SLUG,
    );

    // Copy the URL the card writes, hash and all.
    await page.goto(routes.byKeystage(ART_SLUG, KS3_SLUG));
    await expect(async () => {
      if (!(await page.getByRole("dialog").isVisible())) {
        await page.locator(`a[href="${descriptorUrl}"]`).click();
      }
      await expect(page.getByRole("dialog")).toBeVisible({ timeout: 1_000 });
    }).toPass({ timeout: 10_000 });
    const pasted = new URL(page.url());
    const sectionId = decodeURIComponent(pasted.hash.slice(1));
    expect(sectionId).not.toBe("");

    const fresh = await context.newPage();
    await fresh.goto(pasted.href);

    const section = fresh.locator(`[id="${sectionId}"]`);
    await expect(fresh.getByRole("dialog")).toBeVisible();
    // The dialog covers the section, so check its position alone.
    await expect
      .poll(() =>
        section.evaluate((el) => {
          const { top } = el.getBoundingClientRect();
          return top > 0 && top < innerHeight * 0.4;
        }),
      )
      .toBe(true);

    await fresh.keyboard.press("Escape");
    await expect(fresh.getByRole("dialog")).toBeHidden();

    const link = section.locator(`a[href="${descriptorUrl}"]`);
    await expect(link).toBeFocused();
    await expect(link).toBeInViewport();
  });
});
