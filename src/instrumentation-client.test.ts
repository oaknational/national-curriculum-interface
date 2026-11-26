import { afterEach, describe, expect, test, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  getPosthogConfig: vi.fn(),
  init: vi.fn(),
  applyTrackingConsent: vi.fn(),
}));

vi.mock("posthog-js", () => ({
  default: { init: mocks.init },
}));

vi.mock("@/utils/posthog", () => ({
  getPosthogConfig: mocks.getPosthogConfig,
}));

vi.mock("@/analytics/trackingConsent", () => ({
  applyTrackingConsent: mocks.applyTrackingConsent,
}));

const statisticsConsent = (consentState: string) =>
  `nc_cookie_consent=${encodeURIComponent(
    JSON.stringify([{ policyId: "2", consentState }]),
  )}`;

function setConsentCookie(value: string) {
  document.cookie = `${value}; path=/`;
}

describe("instrumentation client", () => {
  afterEach(() => {
    vi.clearAllMocks();
    vi.resetModules();
    document.cookie = `nc_cookie_consent=; expires=${new Date(0).toUTCString()}; path=/`;
  });

  test("initialises PostHog from the resolved configuration", async () => {
    mocks.getPosthogConfig.mockReturnValue({
      apiKey: "phc_test",
      options: { api_host: "https://eu.i.posthog.com" },
    });

    await import("./instrumentation-client");

    expect(mocks.init).toHaveBeenCalledExactlyOnceWith("phc_test", {
      api_host: "https://eu.i.posthog.com",
    });
  });

  test("syncs PostHog with granted consent straight after init", async () => {
    mocks.getPosthogConfig.mockReturnValue({ apiKey: "phc_test", options: {} });
    setConsentCookie(statisticsConsent("granted"));

    await import("./instrumentation-client");

    expect(mocks.applyTrackingConsent).toHaveBeenCalledExactlyOnceWith(true);
    expect(mocks.init.mock.invocationCallOrder[0]).toBeLessThan(
      mocks.applyTrackingConsent.mock.invocationCallOrder[0]!,
    );
  });

  test("opts out when there is no consent cookie", async () => {
    mocks.getPosthogConfig.mockReturnValue({ apiKey: "phc_test", options: {} });

    await import("./instrumentation-client");

    expect(mocks.applyTrackingConsent).toHaveBeenCalledExactlyOnceWith(false);
  });

  test("opts out when statistics consent was denied", async () => {
    mocks.getPosthogConfig.mockReturnValue({ apiKey: "phc_test", options: {} });
    setConsentCookie(statisticsConsent("denied"));

    await import("./instrumentation-client");

    expect(mocks.applyTrackingConsent).toHaveBeenCalledExactlyOnceWith(false);
  });

  test("does nothing when analytics is disabled", async () => {
    mocks.getPosthogConfig.mockReturnValue(null);

    await import("./instrumentation-client");

    expect(mocks.init).not.toHaveBeenCalled();
    expect(mocks.applyTrackingConsent).not.toHaveBeenCalled();
  });
});
