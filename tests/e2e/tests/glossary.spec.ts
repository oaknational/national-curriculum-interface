import { test, expect, type Locator, type Page } from "@playwright/test";

import { routes } from "../helpers/navigation";
import {
  ART_DESCRIPTOR_SLUG,
  ART_SLUG,
  ART_STRAND_SLUG,
  KS3_SLUG,
} from "../fixtures/mock-data";

function glossaryModal(page: Page) {
  return page.getByRole("dialog", { name: "Glossary" });
}

// A click that lands before the term hydrates is dropped. Retry until the
// glossary opens.
async function openTermFrom(page: Page, term: Locator) {
  await expect(async () => {
    if (!(await glossaryModal(page).isVisible())) await term.click();
    await expect(glossaryModal(page)).toBeVisible({ timeout: 1_000 });
  }).toPass({ timeout: 10_000 });
}

test.describe("Glossary", () => {
  test("a term in a deep-linked descriptor returns focus to that descriptor's link", async ({
    page,
  }) => {
    const url = routes.byStrandDescriptor(
      ART_SLUG,
      ART_STRAND_SLUG,
      ART_DESCRIPTOR_SLUG,
    );
    await page.goto(url);
    const sideModal = page.getByRole("dialog", {
      name: "Additional information",
    });
    await expect(sideModal).toBeVisible();

    // The statement "Sculpture — KS3" is a glossary term.
    await openTermFrom(
      page,
      sideModal.getByRole("button", { name: "Sculpture" }),
    );
    // Hidden from the accessibility tree at once, but still sliding out; wait
    // until it has gone.
    await expect(
      page.getByRole("dialog", {
        name: "Additional information",
        includeHidden: true,
      }),
    ).toHaveCount(0);

    await page.keyboard.press("Escape");
    await expect(glossaryModal(page)).toBeHidden();
    // The card's "Additional information" link points at the deep link.
    await expect(page.locator(`a[href="${url}"]`)).toBeFocused();
  });

  test("Back closes the glossary rather than keeping it over the previous page", async ({
    page,
  }) => {
    // Tabs navigate client-side, keeping the subject layout (and an open term)
    // mounted. A full page load would reset it and prove nothing, so a flag on
    // `window` checks there wasn't one.
    const isSameDocument = () =>
      page.evaluate(() => (window as { softNav?: boolean }).softNav === true);

    await page.goto(routes.byKeystage(ART_SLUG));
    await page.waitForLoadState("networkidle");
    await page.evaluate(() => {
      (window as { softNav?: boolean }).softNav = true;
    });

    await page
      .getByRole("navigation", { name: "Key stages and year groups" })
      .getByRole("link", { name: "Key stage 3" })
      .click();
    await expect(page).toHaveURL(routes.byKeystage(ART_SLUG, KS3_SLUG));
    expect(await isSameDocument()).toBe(true);
    await openTermFrom(page, page.getByTestId("glossary-term").first());

    await page.goBack();
    await expect(page).toHaveURL(routes.byKeystage(ART_SLUG));
    await expect(glossaryModal(page)).toBeHidden();
    expect(await isSameDocument()).toBe(true);
  });
});
