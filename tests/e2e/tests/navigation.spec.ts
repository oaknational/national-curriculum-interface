import { test, expect } from "@playwright/test";

import { routes } from "../helpers/navigation";
import {
  ART_SLUG,
  ART_STRAND_SLUG,
  KS3_SLUG,
  MATHEMATICS_SLUG,
} from "../fixtures/mock-data";

test.describe("Keyboard navigation", () => {
  test("Escape closes the subjects menu and returns focus to its trigger", async ({
    page,
  }) => {
    await page.goto(routes.home);

    const trigger = page.getByRole("button", { name: "Browse subjects" });
    await trigger.click();

    const menu = page.locator("#top-nav-subjects-menu");
    await menu.getByRole("link", { name: "Mathematics" }).focus();
    await page.keyboard.press("Escape");

    await expect(menu).toBeHidden();
    await expect(trigger).toBeFocused();
  });

  test("Tab from the last subject closes the menu and leaves the nav", async ({
    page,
  }) => {
    await page.goto(routes.home);

    const nav = page.getByRole("navigation", { name: "Website" });
    const menu = page.locator("#top-nav-subjects-menu");
    await page.getByRole("button", { name: "Browse subjects" }).click();

    await menu.getByRole("link").last().focus();
    await page.keyboard.press("Tab");

    await expect(menu).toBeHidden();
    const focusLeftNav = await nav.evaluate(
      (el) =>
        document.activeElement !== document.body &&
        !el.contains(document.activeElement),
    );
    expect(focusLeftNav).toBe(true);
  });

  test("keyboard activation focuses a section heading when it has no control", async ({
    page,
  }) => {
    await page.goto(routes.byKeystage(MATHEMATICS_SLUG));

    const rationaleLink = page
      .getByRole("navigation", { name: "Contents" })
      .getByRole("link", { name: "Rationale" });
    await rationaleLink.focus();
    await page.keyboard.press("Enter");

    await expect(
      page.getByRole("heading", { name: "Rationale" }),
    ).toBeFocused();
  });

  test("keyboard activation of a strand title focuses the first control in its substrands", async ({
    page,
  }) => {
    // Art's key stage 3 descriptors carry guidance and glossary terms, so the
    // substrands have controls to land on.
    await page.goto(routes.byKeystage(ART_SLUG, KS3_SLUG));

    const navigationLink = page
      .getByRole("navigation", { name: "Strands" })
      .getByRole("link", { name: "Making", exact: true });
    await navigationLink.focus();
    await page.keyboard.press("Enter");

    // The strand's id marks only its heading; the controls sit in the
    // substrand cards that follow, whose ids are prefixed with the strand's
    // slug. The first may be a glossary term in a statement or an
    // "Additional information" link.
    await expect(
      page
        .locator(`[id^='${ART_STRAND_SLUG}-']`)
        .locator(":is(a[href], button)")
        .first(),
    ).toBeFocused();
  });
});
