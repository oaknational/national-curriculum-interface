import type { Consent } from "@oaknational/oak-components";

import {
  COOKIE_CONSENT_KEY,
  COOKIE_CONSENT_POLICY_IDS,
} from "@/context/CookieConsent/Constants";

/** The consent cookie is the source of truth, on client and server. */

export type CookieHeader = string | string[] | undefined;

const ONE_YEAR_MS = 365 * 24 * 60 * 60 * 1000;

function toCookieString(cookieHeader: string | string[]) {
  return Array.isArray(cookieHeader) ? cookieHeader.join("; ") : cookieHeader;
}

/** The raw consent cookie value from a `Cookie` header or `document.cookie`. */
export function readConsentCookieValue(cookieHeader: CookieHeader) {
  if (!cookieHeader) return undefined;

  const prefix = `${COOKIE_CONSENT_KEY}=`;
  return toCookieString(cookieHeader)
    .split(/;\s*/)
    .find((cookie) => cookie.startsWith(prefix))
    ?.slice(prefix.length);
}

function isConsent(value: unknown): value is Consent {
  return (
    !!value &&
    typeof value === "object" &&
    typeof (value as Consent).policyId === "string" &&
    typeof (value as Consent).consentState === "string"
  );
}

function decode(value: string) {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

/** Accepts raw or URI-encoded JSON; `null` if missing or malformed. */
export function parseConsentCookieValue(
  value: string | undefined,
): Consent[] | null {
  if (!value) return null;

  try {
    const consents: unknown = JSON.parse(decode(value));
    if (!Array.isArray(consents)) return null;
    return consents.filter(isConsent);
  } catch {
    return null;
  }
}

/** Reads the stored consents from a `Cookie` header or `document.cookie`. */
export function readStoredConsent(cookieHeader: CookieHeader) {
  return parseConsentCookieValue(readConsentCookieValue(cookieHeader));
}

export function isStatisticsGranted(
  consents: readonly Consent[] | null | undefined,
) {
  return !!consents?.some(
    (consent) =>
      consent.policyId === COOKIE_CONSENT_POLICY_IDS.STATISTICS &&
      consent.consentState === "granted",
  );
}

/** Whether the cookies carry the user's statistics (PostHog) consent. */
export function hasStatisticsConsent(cookieHeader: CookieHeader) {
  return isStatisticsGranted(readStoredConsent(cookieHeader));
}

/** Stores the choice for a year, via `document.cookie` if no Cookie Store. */
export function writeStoredConsent(consents: readonly Consent[]) {
  const value = JSON.stringify(consents);
  const expires = Date.now() + ONE_YEAR_MS;

  if (globalThis.cookieStore) {
    void globalThis.cookieStore.set({
      name: COOKIE_CONSENT_KEY,
      value,
      expires,
      path: "/",
      sameSite: "lax",
    });
    return;
  }

  document.cookie = [
    `${COOKIE_CONSENT_KEY}=${encodeURIComponent(value)}`,
    `expires=${new Date(expires).toUTCString()}`,
    "path=/",
    "samesite=lax",
  ].join("; ");
}
