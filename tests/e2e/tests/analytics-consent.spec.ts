import { expect, test, type Page } from "@playwright/test";

import {
  E2E_POSTHOG_API_HOST,
  E2E_POSTHOG_API_KEY,
  interceptPostHog,
  type CapturedEvent,
} from "../helpers/posthog";

/**
 * Analytics must only run with statistics consent, and the `nc_cookie_consent`
 * cookie is the source of truth. These tests need the locally built app,
 * which playwright.config.ts builds with PostHog pointed at a fake host.
 * Against a deployed BASE_URL they are skipped, so no real data is sent.
 */
test.skip(
  !!(process.env.BASE_URL || process.env.VERCEL_URL),
  "Needs the locally built app with the e2e PostHog configuration",
);

const SUBJECT_PAGE = "/subjects/computing/by-keystage/overview";
const BANNER_TEXT = /This site uses cookies/;
// posthog-js sends queued events every few seconds.
const FLUSH_WAIT_MS = 5_000;
const PH_OPT_IN_KEY = `__ph_opt_in_out_${E2E_POSTHOG_API_KEY}`;
const PH_PERSISTENCE_KEY = `ph_${E2E_POSTHOG_API_KEY}_posthog`;

const pageviewsOf = (events: CapturedEvent[]) =>
  events.filter((event) => event.event === "$pageview");

/** Waits long enough that anything PostHog had queued would have been sent. */
async function waitForPostHogFlush(page: Page) {
  // There is no event to wait for when the assertion is that nothing is sent.
  await page.waitForTimeout(FLUSH_WAIT_MS);
}

const eventsOnPage = (events: CapturedEvent[], path: string) =>
  events.filter((event) =>
    String(event.properties.$current_url ?? "").includes(path),
  );

/** Proves capture works in this browser, so "nothing sent" is meaningful. */
async function expectPageviewAfterAccepting(
  page: Page,
  events: CapturedEvent[],
  path: string,
) {
  await acceptAnalytics(page);
  await expect
    .poll(() => pageviewsOf(events).map((e) => e.properties.page_path), {
      timeout: 15_000,
    })
    .toContain(path);
}

async function acceptAnalytics(page: Page) {
  await expect(page.getByText(BANNER_TEXT)).toBeVisible();
  await page.getByRole("button", { name: "Accept all cookies" }).click();
  await expect(page.getByText(BANNER_TEXT)).toBeHidden();
}

test.describe("Analytics consent", () => {
  test("sends no analytics events or identifiers before consent is given", async ({
    page,
  }) => {
    const events = await interceptPostHog(page);
    // No POST at all: flags and event requests would carry an anonymous ID.
    const posts: string[] = [];
    page.on("request", (request) => {
      if (
        request.method() === "POST" &&
        request.url().startsWith(E2E_POSTHOG_API_HOST)
      ) {
        posts.push(request.url());
      }
    });

    await page.goto(SUBJECT_PAGE);
    await expect(page.getByText(BANNER_TEXT)).toBeVisible();
    await waitForPostHogFlush(page);

    expect(events).toEqual([]);
    expect(posts).toEqual([]);
    await expectPageviewAfterAccepting(page, events, SUBJECT_PAGE);
  });

  test("records the page the user is on when they accept", async ({ page }) => {
    const events = await interceptPostHog(page);

    await page.goto(SUBJECT_PAGE);
    await acceptAnalytics(page);

    await expect
      .poll(() => pageviewsOf(events).map((e) => e.properties.page_path), {
        timeout: 15_000,
      })
      .toEqual([SUBJECT_PAGE]);
  });

  test("stops sending events and clears PostHog storage when consent is withdrawn", async ({
    page,
  }) => {
    const events = await interceptPostHog(page);

    await page.goto("/cookie-policy");
    await acceptAnalytics(page);
    await expect.poll(() => pageviewsOf(events).length).toBe(1);

    await page
      .getByRole("button", { name: "cookie settings", exact: true })
      .click();
    const statistics = page.getByRole("checkbox", { name: "Statistics" });
    await expect(statistics).toBeChecked();
    await statistics.uncheck();
    await page.getByRole("button", { name: "Confirm my choices" }).click();

    await page.goto(SUBJECT_PAGE);
    await waitForPostHogFlush(page);

    expect(eventsOnPage(events, SUBJECT_PAGE)).toEqual([]);
    const cookies = await page.context().cookies();
    expect(cookies.map((c) => c.name)).not.toContain(PH_PERSISTENCE_KEY);
    expect(
      await page.evaluate(
        (key) => window.localStorage.getItem(key),
        PH_PERSISTENCE_KEY,
      ),
    ).toBeNull();
  });

  test("ignores a stale PostHog opt-in once the consent cookie has gone", async ({
    page,
  }) => {
    const events = await interceptPostHog(page);

    // A previous visit opted PostHog in; the consent cookie has since
    // expired or been cleared, but PostHog's own flag is still stored.
    await page.goto("/");
    await page.evaluate(
      (key) => window.localStorage.setItem(key, "1"),
      PH_OPT_IN_KEY,
    );

    await page.goto(SUBJECT_PAGE);
    await expect(page.getByText(BANNER_TEXT)).toBeVisible();
    await waitForPostHogFlush(page);

    // PostHog reads its flag live, so the setup page itself may report
    // leaving; only the page loaded with the stale flag matters here.
    expect(eventsOnPage(events, SUBJECT_PAGE)).toEqual([]);
    expect(
      await page.evaluate(
        (key) => window.localStorage.getItem(key),
        PH_OPT_IN_KEY,
      ),
    ).not.toBe("1");
    await expectPageviewAfterAccepting(page, events, SUBJECT_PAGE);
  });
});
