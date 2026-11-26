import type { Consent } from "@oaknational/oak-components";
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";

import {
  hasStatisticsConsent,
  isStatisticsGranted,
  parseConsentCookieValue,
  readStoredConsent,
  writeStoredConsent,
} from "./consent";

import {
  COOKIE_CONSENT_KEY,
  COOKIE_CONSENT_POLICY_IDS,
} from "@/context/CookieConsent/Constants";

const consents = (statistics: Consent["consentState"]): Consent[] => [
  {
    policyId: COOKIE_CONSENT_POLICY_IDS.STRICTLY_NECESSARY,
    consentState: "granted",
  },
  { policyId: COOKIE_CONSENT_POLICY_IDS.STATISTICS, consentState: statistics },
];

const rawCookie = (statistics: Consent["consentState"]) =>
  `${COOKIE_CONSENT_KEY}=${JSON.stringify(consents(statistics))}`;

const encodedCookie = (statistics: Consent["consentState"]) =>
  `${COOKIE_CONSENT_KEY}=${encodeURIComponent(JSON.stringify(consents(statistics)))}`;

function clearCookies() {
  for (const cookie of document.cookie.split(/;\s*/)) {
    const name = cookie.split("=")[0];
    if (name)
      document.cookie = `${name}=; expires=${new Date(0).toUTCString()}; path=/`;
  }
}

describe("consent cookie", () => {
  describe("hasStatisticsConsent", () => {
    test("is true when statistics consent is granted", () => {
      expect(hasStatisticsConsent(`other=1; ${rawCookie("granted")}`)).toBe(
        true,
      );
      expect(hasStatisticsConsent(["other=1", rawCookie("granted")])).toBe(
        true,
      );
    });

    test("reads the URI-encoded value written by the document.cookie fallback", () => {
      expect(hasStatisticsConsent(encodedCookie("granted"))).toBe(true);
    });

    test("is false when statistics consent is denied or pending", () => {
      expect(hasStatisticsConsent(rawCookie("denied"))).toBe(false);
      expect(
        hasStatisticsConsent(
          `${COOKIE_CONSENT_KEY}=${JSON.stringify([
            {
              policyId: COOKIE_CONSENT_POLICY_IDS.STATISTICS,
              consentState: "pending",
            },
          ])}`,
        ),
      ).toBe(false);
    });

    test("is false when the consent cookie is missing or malformed", () => {
      expect(hasStatisticsConsent(undefined)).toBe(false);
      expect(hasStatisticsConsent("")).toBe(false);
      expect(hasStatisticsConsent("other=1")).toBe(false);
      expect(hasStatisticsConsent(`${COOKIE_CONSENT_KEY}=not-json`)).toBe(
        false,
      );
      expect(hasStatisticsConsent(`${COOKIE_CONSENT_KEY}={}`)).toBe(false);
    });

    test("does not match a cookie whose name only ends with the key", () => {
      expect(
        hasStatisticsConsent(
          `x_${COOKIE_CONSENT_KEY}=${JSON.stringify(consents("granted"))}`,
        ),
      ).toBe(false);
    });
  });

  test("parseConsentCookieValue drops malformed entries", () => {
    const value = JSON.stringify([
      null,
      { policyId: 2 },
      {
        policyId: COOKIE_CONSENT_POLICY_IDS.STATISTICS,
        consentState: "granted",
      },
    ]);

    expect(parseConsentCookieValue(value)).toEqual([
      {
        policyId: COOKIE_CONSENT_POLICY_IDS.STATISTICS,
        consentState: "granted",
      },
    ]);
  });

  test("isStatisticsGranted handles missing consent", () => {
    expect(isStatisticsGranted(null)).toBe(false);
    expect(isStatisticsGranted(undefined)).toBe(false);
  });

  describe("writeStoredConsent", () => {
    const NOW = new Date("2026-09-16T12:00:00Z").getTime();
    const ONE_YEAR_MS = 365 * 24 * 60 * 60 * 1000;

    beforeEach(() => {
      vi.setSystemTime(NOW);
    });

    afterEach(() => {
      vi.useRealTimers();
      Reflect.deleteProperty(globalThis, "cookieStore");
      clearCookies();
    });

    test("uses the Cookie Store API when it is available", () => {
      const set = vi.fn().mockResolvedValue(undefined);
      Object.defineProperty(globalThis, "cookieStore", {
        configurable: true,
        value: { set },
      });

      writeStoredConsent(consents("granted"));

      expect(set).toHaveBeenCalledExactlyOnceWith({
        name: COOKIE_CONSENT_KEY,
        value: JSON.stringify(consents("granted")),
        expires: NOW + ONE_YEAR_MS,
        path: "/",
        sameSite: "lax",
      });
    });

    test("falls back to document.cookie and round-trips through the reader", () => {
      writeStoredConsent(consents("granted"));

      expect(readStoredConsent(document.cookie)).toEqual(consents("granted"));
      expect(hasStatisticsConsent(document.cookie)).toBe(true);
    });
  });
});
