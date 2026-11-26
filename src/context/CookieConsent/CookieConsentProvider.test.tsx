import {
  OakCookieConsent,
  useCookieConsent,
  type Consent,
} from "@oaknational/oak-components";
import { act, fireEvent, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";

import { CookieConsentProvider } from "./CookieConsentProvider";
import { COOKIE_CONSENT_KEY, COOKIE_CONSENT_POLICY_IDS } from "./Constants";

import { renderWithTheme } from "@/utils/test";

const mocks = vi.hoisted(() => ({
  applyConsentChoice: vi.fn(),
}));

vi.mock("@/analytics/trackingConsent", () => mocks);

const NOW = new Date("2026-09-16T12:00:00Z").getTime();
const ONE_YEAR_MS = 365 * 24 * 60 * 60 * 1000;

const cookieStoreSet = vi.fn().mockResolvedValue(undefined);

function clearConsentCookie() {
  document.cookie = `${COOKIE_CONSENT_KEY}=; expires=${new Date(0).toUTCString()}; path=/`;
}

function OpenSettingsButton() {
  const { openSettings } = useCookieConsent();
  return <button onClick={openSettings}>Open cookie settings</button>;
}

async function renderProvider(initialConsent?: Consent[]) {
  if (initialConsent) {
    document.cookie = `${COOKIE_CONSENT_KEY}=${encodeURIComponent(
      JSON.stringify(initialConsent),
    )}; path=/`;
  }
  const result = renderWithTheme(
    <CookieConsentProvider>
      <span>child</span>
      <OpenSettingsButton />
      <OakCookieConsent policyURL="/cookie-policy" />
    </CookieConsentProvider>,
  );
  await act(async () => {});
  return result;
}

const bannerText = /This site uses cookies/;

const getStatisticsCheckbox = () =>
  screen.getByRole<HTMLInputElement>("checkbox", { name: "Statistics" });

async function openSettings() {
  fireEvent.click(screen.getByRole("button", { name: "Open cookie settings" }));
  await act(async () => {});
}

// The settings modal unmounts once its exit transition finishes, so its
// checkboxes are re-initialised from the provider's consents on reopen.
async function waitForSettingsToClose() {
  await waitFor(
    () =>
      expect(screen.queryByRole("checkbox", { name: "Statistics" })).toBeNull(),
    { timeout: 2000 },
  );
}

describe("CookieConsentProvider", () => {
  beforeEach(() => {
    vi.setSystemTime(NOW);
    Object.defineProperty(globalThis, "cookieStore", {
      configurable: true,
      value: { set: cookieStoreSet },
    });
  });

  afterEach(() => {
    vi.clearAllMocks();
    vi.useRealTimers();
    Reflect.deleteProperty(globalThis, "cookieStore");
    clearConsentCookie();
  });

  test("renders children", async () => {
    await renderProvider();
    expect(screen.getByText("child")).toBeTruthy();
  });

  test("shows the banner on first visit (no stored consent)", async () => {
    await renderProvider();
    expect(screen.getByText(bannerText)).toBeTruthy();
  });

  test("does not show the banner when consent has already been stored", async () => {
    await renderProvider([
      {
        policyId: COOKIE_CONSENT_POLICY_IDS.STATISTICS,
        consentState: "denied",
      },
    ]);
    expect(screen.queryByText(bannerText)).toBeNull();
  });

  test("accepting all persists granted consent and applies it to PostHog", async () => {
    await renderProvider();
    fireEvent.click(screen.getByRole("button", { name: "Accept all cookies" }));

    const expected: Consent[] = [
      {
        policyId: COOKIE_CONSENT_POLICY_IDS.STRICTLY_NECESSARY,
        consentState: "granted",
      },
      {
        policyId: COOKIE_CONSENT_POLICY_IDS.STATISTICS,
        consentState: "granted",
      },
    ];
    expect(cookieStoreSet).toHaveBeenCalledExactlyOnceWith({
      name: COOKIE_CONSENT_KEY,
      value: JSON.stringify(expected),
      expires: NOW + ONE_YEAR_MS,
      path: "/",
      sameSite: "lax",
    });
    expect(mocks.applyConsentChoice).toHaveBeenCalledExactlyOnceWith(true);
  });

  test("rejecting persists denied statistics and applies it to PostHog", async () => {
    await renderProvider();
    fireEvent.click(
      screen.getByRole("button", { name: "Reject non-essential cookies" }),
    );

    expect(cookieStoreSet).toHaveBeenCalledOnce();
    const cookie = cookieStoreSet.mock.calls[0]?.[0] as CookieInit;
    expect(cookie.name).toBe(COOKIE_CONSENT_KEY);
    expect(JSON.parse(cookie.value)).toEqual([
      {
        policyId: COOKIE_CONSENT_POLICY_IDS.STRICTLY_NECESSARY,
        consentState: "granted",
      },
      {
        policyId: COOKIE_CONSENT_POLICY_IDS.STATISTICS,
        consentState: "denied",
      },
    ]);
    expect(mocks.applyConsentChoice).toHaveBeenCalledExactlyOnceWith(false);
  });

  // PostHog is synced with the stored choice at init (instrumentation-client).
  test("does not change PostHog consent on load", async () => {
    await renderProvider([
      {
        policyId: COOKIE_CONSENT_POLICY_IDS.STATISTICS,
        consentState: "granted",
      },
    ]);
    expect(mocks.applyConsentChoice).not.toHaveBeenCalled();
  });

  test("shows the banner again when the stored cookie is malformed", async () => {
    document.cookie = `${COOKIE_CONSENT_KEY}=not-json; path=/`;
    await renderProvider();
    expect(screen.getByText(bannerText)).toBeTruthy();
  });

  describe("without the Cookie Store API", () => {
    beforeEach(() => {
      Reflect.deleteProperty(globalThis, "cookieStore");
    });

    test("still shows the banner on first visit", async () => {
      await renderProvider();
      expect(screen.getByText(bannerText)).toBeTruthy();
    });

    test("stores the choice in document.cookie", async () => {
      await renderProvider();
      fireEvent.click(
        screen.getByRole("button", { name: "Accept all cookies" }),
      );

      expect(document.cookie).toContain(`${COOKIE_CONSENT_KEY}=`);
      expect(mocks.applyConsentChoice).toHaveBeenCalledExactlyOnceWith(true);
    });

    test("does not show the banner when consent was stored", async () => {
      await renderProvider([
        {
          policyId: COOKIE_CONSENT_POLICY_IDS.STATISTICS,
          consentState: "denied",
        },
      ]);
      expect(screen.queryByText(bannerText)).toBeNull();
    });
  });

  test("hides the banner after a choice is made", async () => {
    await renderProvider();
    fireEvent.click(screen.getByRole("button", { name: "Accept all cookies" }));
    expect(screen.queryByText(bannerText)).toBeNull();
  });

  test("settings reflect consent accepted from the banner", async () => {
    await renderProvider();
    fireEvent.click(screen.getByRole("button", { name: "Accept all cookies" }));

    await openSettings();
    expect(getStatisticsCheckbox().checked).toBe(true);
  });

  test("settings reflect consent changed in the settings modal", async () => {
    await renderProvider([
      {
        policyId: COOKIE_CONSENT_POLICY_IDS.STATISTICS,
        consentState: "granted",
      },
    ]);

    await openSettings();
    expect(getStatisticsCheckbox().checked).toBe(true);
    fireEvent.click(getStatisticsCheckbox());
    fireEvent.click(screen.getByRole("button", { name: "Confirm my choices" }));
    await waitForSettingsToClose();

    await openSettings();
    expect(getStatisticsCheckbox().checked).toBe(false);
  });
});
