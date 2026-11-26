import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";

import { applyConsentChoice, applyTrackingConsent } from "./trackingConsent";

const mocks = vi.hoisted(() => ({
  posthog: {
    __loaded: true,
    has_opted_in_capturing: vi.fn(() => false),
    // With opt_out_capturing_by_default, PostHog is opted out until told
    // otherwise.
    has_opted_out_capturing: vi.fn(() => true),
    opt_in_capturing: vi.fn(),
    opt_out_capturing: vi.fn(),
  },
  capturePageView: vi.fn(),
}));

vi.mock("posthog-js", () => ({ default: mocks.posthog }));
vi.mock("./pageview", () => ({ capturePageView: mocks.capturePageView }));

beforeEach(() => {
  mocks.posthog.__loaded = true;
});

afterEach(() => {
  vi.clearAllMocks();
});

describe("applyTrackingConsent", () => {
  test("opts in when consent is granted and PostHog is not yet opted in", () => {
    expect(applyTrackingConsent(true)).toBe(true);
    expect(mocks.posthog.opt_in_capturing).toHaveBeenCalledOnce();
  });

  test("does not opt in again when PostHog is already opted in", () => {
    mocks.posthog.has_opted_in_capturing.mockReturnValueOnce(true);

    expect(applyTrackingConsent(true)).toBe(false);
    expect(mocks.posthog.opt_in_capturing).not.toHaveBeenCalled();
  });

  test("opts out a stale PostHog opt-in when consent is not granted", () => {
    mocks.posthog.has_opted_out_capturing.mockReturnValueOnce(false);

    expect(applyTrackingConsent(false)).toBe(false);
    expect(mocks.posthog.opt_out_capturing).toHaveBeenCalledOnce();
    expect(mocks.posthog.opt_in_capturing).not.toHaveBeenCalled();
  });

  test("writes nothing when PostHog is already opted out", () => {
    applyTrackingConsent(false);

    expect(mocks.posthog.opt_out_capturing).not.toHaveBeenCalled();
  });

  test("does nothing when PostHog is not loaded", () => {
    mocks.posthog.__loaded = false;

    expect(applyTrackingConsent(true)).toBe(false);
    applyTrackingConsent(false);
    expect(mocks.posthog.opt_in_capturing).not.toHaveBeenCalled();
    expect(mocks.posthog.opt_out_capturing).not.toHaveBeenCalled();
  });
});

describe("applyConsentChoice", () => {
  test("captures the current page when the user opts in", () => {
    applyConsentChoice(true);

    expect(mocks.capturePageView).toHaveBeenCalledExactlyOnceWith();
  });

  test("does not capture the page again when already opted in", () => {
    mocks.posthog.has_opted_in_capturing.mockReturnValueOnce(true);
    applyConsentChoice(true);

    expect(mocks.capturePageView).not.toHaveBeenCalled();
  });

  test("does not capture the page when the user declines", () => {
    applyConsentChoice(false);

    expect(mocks.capturePageView).not.toHaveBeenCalled();
  });
});
