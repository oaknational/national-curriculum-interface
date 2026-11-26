import { gunzipSync } from "node:zlib";

import type { Page, Request } from "@playwright/test";

/** Fake key and unresolvable host, so e2e runs never reach real PostHog. */
export const E2E_POSTHOG_API_KEY = "phc_e2e";
export const E2E_POSTHOG_API_HOST = "https://e2e-posthog.invalid";

export type CapturedEvent = {
  event: string;
  properties: Record<string, unknown>;
};

const isGzip = (body: Buffer) => body[0] === 0x1f && body[1] === 0x8b;

/** posthog-js may send gzip, base64 form data or plain JSON. */
function decodeBody(request: Request): unknown {
  const body = request.postDataBuffer();
  if (!body?.length) return undefined;

  let text = isGzip(body)
    ? gunzipSync(body).toString("utf8")
    : body.toString("utf8");
  if (text.startsWith("data=")) {
    text = Buffer.from(decodeURIComponent(text.slice(5)), "base64").toString(
      "utf8",
    );
  }

  try {
    return JSON.parse(text);
  } catch {
    return undefined;
  }
}

/** The analytics events in a PostHog request (none for flags/config calls). */
export function capturedEvents(request: Request): CapturedEvent[] {
  const payload = decodeBody(request);
  const events: unknown[] = Array.isArray(payload)
    ? payload
    : payload && typeof payload === "object" && "batch" in payload
      ? (payload.batch as unknown[])
      : [payload];

  return events.filter(
    (event): event is CapturedEvent =>
      !!event &&
      typeof event === "object" &&
      typeof (event as CapturedEvent).event === "string",
  );
}

/**
 * Records events sent to the e2e PostHog host. Hides Playwright's bot
 * signals, which posthog-js would otherwise drop every event for.
 */
export async function interceptPostHog(page: Page) {
  await page.addInitScript(() => {
    Object.defineProperty(Navigator.prototype, "webdriver", {
      configurable: true,
      get: () => false,
    });
    Object.defineProperty(Navigator.prototype, "userAgentData", {
      configurable: true,
      get: () => undefined,
    });
  });

  const events: CapturedEvent[] = [];
  await page.route(`${E2E_POSTHOG_API_HOST}/**`, async (route) => {
    events.push(...capturedEvents(route.request()));
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: "{}",
    });
  });
  return events;
}
