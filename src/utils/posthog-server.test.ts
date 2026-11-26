import { afterEach, describe, expect, test, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  PostHog: vi.fn(),
  cookieStoreFromHeader: vi.fn(),
  readPostHogCookie: vi.fn(),
}));

vi.mock("posthog-node", () => mocks);

describe("PostHog server client", () => {
  afterEach(() => {
    vi.clearAllMocks();
    vi.resetModules();
    vi.unstubAllEnvs();
  });

  test("returns null when the project key is unset", async () => {
    vi.stubEnv("NEXT_PUBLIC_POSTHOG_API_KEY", "");
    const { getPostHogServer } = await import("./posthog-server");

    expect(getPostHogServer()).toBeNull();
    expect(mocks.PostHog).not.toHaveBeenCalled();
  });

  test("creates one immediately-flushing server client", async () => {
    vi.stubEnv("NEXT_PUBLIC_POSTHOG_API_KEY", "phc_test");
    vi.stubEnv("NEXT_PUBLIC_POSTHOG_API_HOST", "https://ingest.example.com");
    const instance = { captureException: vi.fn() };
    mocks.PostHog.mockImplementation(function () {
      return instance;
    });
    const { getPostHogServer } = await import("./posthog-server");

    expect(getPostHogServer()).toBe(instance);
    expect(getPostHogServer()).toBe(instance);
    expect(mocks.PostHog).toHaveBeenCalledExactlyOnceWith("phc_test", {
      host: "https://ingest.example.com",
      flushAt: 1,
      flushInterval: 0,
    });
  });

  test("reads an anonymous distinct ID with PostHog's cookie helpers", async () => {
    vi.stubEnv("NEXT_PUBLIC_POSTHOG_API_KEY", "phc_test");
    mocks.cookieStoreFromHeader.mockReturnValue("cookies");
    mocks.readPostHogCookie.mockReturnValue({ distinctId: "anonymous-id" });
    const { getPostHogDistinctId } = await import("./posthog-server");

    expect(getPostHogDistinctId("ph_test_posthog=%7B%7D")).toBe("anonymous-id");
    expect(mocks.cookieStoreFromHeader).toHaveBeenCalledWith(
      "ph_test_posthog=%7B%7D",
    );
    expect(mocks.readPostHogCookie).toHaveBeenCalledWith("cookies", "phc_test");
  });

  test("re-exports the shared consent check", async () => {
    const { hasStatisticsConsent } = await import("./posthog-server");
    const shared = await import("@/analytics/consent");

    expect(hasStatisticsConsent).toBe(shared.hasStatisticsConsent);
  });
});
