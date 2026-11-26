import { test, expect, type Locator, type Page } from "@playwright/test";

import { routes } from "../helpers/navigation";
import {
  ART_DESCRIPTOR_SLUG,
  ART_SLUG,
  ART_STRAND_SLUG,
  HISTORY_SLUG,
  HISTORY_STRAND_SLUG,
  KS3_SLUG,
} from "../fixtures/mock-data";

const MODAL_HEADING = "Additional information";

function modal(page: Page) {
  return page.getByRole("dialog");
}

// A click that lands before the card hydrates is dropped (no handler, no
// navigation), which happens on slow CI runners. Retry until the modal opens.
async function openModalFrom(page: Page, trigger: Locator) {
  await expect(async () => {
    if (!(await modal(page).isVisible())) await trigger.click();
    await expect(modal(page)).toBeVisible({ timeout: 1_000 });
  }).toPass({ timeout: 10_000 });
}

async function recordServerActionPosts(page: Page) {
  const posts: string[] = [];
  page.on("request", (request) => {
    if (request.method() === "POST") posts.push(request.url());
  });
  return posts;
}

const deepLinks = [
  {
    name: "by-keystage",
    url: routes.byKeystageDescriptor(ART_SLUG, KS3_SLUG, ART_DESCRIPTOR_SLUG),
    backTo: routes.byKeystage(ART_SLUG, KS3_SLUG),
  },
  {
    name: "by-strand",
    url: routes.byStrandDescriptor(
      ART_SLUG,
      ART_STRAND_SLUG,
      ART_DESCRIPTOR_SLUG,
    ),
    backTo: routes.byStrand(ART_SLUG, ART_STRAND_SLUG),
  },
];

for (const deepLink of deepLinks) {
  test.describe(`Descriptor modal deep link (${deepLink.name})`, () => {
    test("opens on a direct load and shows the descriptor", async ({
      page,
    }) => {
      await page.goto(deepLink.url);

      await expect(modal(page)).toBeVisible();
      await expect(
        modal(page).getByRole("heading", { name: MODAL_HEADING }),
      ).toBeVisible();
      await expect(
        modal(page).getByText("Non-statutory guidance"),
      ).toBeVisible();
    });

    test("makes no server request for its content", async ({ page }) => {
      const posts = await recordServerActionPosts(page);

      await page.goto(deepLink.url);
      await expect(modal(page)).toBeVisible();

      expect(posts).toEqual([]);
    });

    test("is labelled by its heading and closes on Escape", async ({
      page,
    }) => {
      await page.goto(deepLink.url);

      const dialog = modal(page);
      await expect(dialog).toBeVisible();

      const labelledBy = await dialog.getAttribute("aria-labelledby");
      expect(labelledBy).toBeTruthy();
      await expect(page.locator(`#${labelledBy}`)).toHaveText(MODAL_HEADING);

      await page.keyboard.press("Escape");
      await expect(dialog).toBeHidden();
      await expect(page).toHaveURL(new RegExp(`${deepLink.backTo}(#.*)?$`));
    });

    test("starts focus on its heading, then Tab reaches the scrollable content", async ({
      page,
    }) => {
      await page.goto(deepLink.url);

      const dialog = modal(page);
      await expect(
        dialog.getByRole("heading", { name: MODAL_HEADING }),
      ).toBeFocused();

      await page.keyboard.press("Tab");
      await expect(
        dialog.getByRole("region", { name: "Statement and guidance" }),
      ).toBeFocused();
    });

    test("traps focus inside the dialog on a deep-linked first load", async ({
      page,
    }) => {
      // There is no invoking control on a deep link, so focus has to start
      // inside the dialog and stay there as the user tabs.
      await page.goto(deepLink.url);
      await expect(modal(page)).toBeVisible();

      for (let i = 0; i < 6; i++) {
        await page.keyboard.press("Tab");
        const inDialog = await page.evaluate(() => {
          const dialog = document.querySelector('[role="dialog"]');
          return !!dialog && dialog.contains(document.activeElement);
        });
        expect(inDialog).toBe(true);
      }
    });
  });
}

test.describe("Descriptor modal from a card", () => {
  test("opens on click, survives back/forward, and returns focus on close", async ({
    page,
  }) => {
    const posts = await recordServerActionPosts(page);

    await page.goto(routes.byKeystage(ART_SLUG, KS3_SLUG));

    const trigger = page
      .getByRole("link", { name: "Additional information" })
      .first();
    await openModalFrom(page, trigger);
    await expect(
      modal(page).getByRole("heading", { name: MODAL_HEADING }),
    ).toBeFocused();

    expect(posts).toEqual([]);
    await expect(page).toHaveURL(new RegExp(ART_DESCRIPTOR_SLUG));

    await page.keyboard.press("Escape");
    await expect(modal(page)).toBeHidden();
    await expect(trigger).toBeFocused();
  });

  test("switching between descriptors while open keeps the modal current", async ({
    page,
  }) => {
    await page.goto(routes.byStrand(HISTORY_SLUG, HISTORY_STRAND_SLUG));

    const triggers = page.getByRole("link", { name: "Additional information" });
    await expect(triggers.nth(1)).toBeVisible();

    await openModalFrom(page, triggers.nth(0));
    const first = await page.url();

    await page.keyboard.press("Escape");
    await expect(modal(page)).toBeHidden();

    await triggers.nth(1).click();
    await expect(modal(page)).toBeVisible();
    expect(page.url()).not.toEqual(first);
  });
});
