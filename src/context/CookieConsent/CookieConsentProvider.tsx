"use client";

import {
  type ReactNode,
  useLayoutEffect,
  useState,
  useSyncExternalStore,
} from "react";
import { Consent, OakCookieConsentProvider } from "@oaknational/oak-components";
import { useCookieConsent } from "@oaknational/oak-components";

import { COOKIE_CONSENT_POLICIES } from "./Constants";

import {
  isStatisticsGranted,
  parseConsentCookieValue,
  readConsentCookieValue,
  writeStoredConsent,
} from "@/analytics/consent";
import { applyConsentChoice } from "@/analytics/trackingConsent";

function ShowBannerOnFirstVisit({ show }: { show: boolean }) {
  const { showBanner } = useCookieConsent();
  useLayoutEffect(() => {
    if (show) showBanner();
  }, [show, showBanner]);
  return null;
}

// Only this provider changes the cookie, so there's nothing to subscribe to.
const subscribeToNothing = () => () => {};
const readCookieValue = () => readConsentCookieValue(document.cookie) ?? null;
// Pages are statically rendered, so the cookie is unknown until hydration.
const readServerCookieValue = () => undefined;

export function CookieConsentProvider({ children }: { children: ReactNode }) {
  const cookieValue = useSyncExternalStore(
    subscribeToNothing,
    readCookieValue,
    readServerCookieValue,
  );
  const [chosenConsent, setChosenConsent] = useState<Consent[]>();

  // undefined until the cookie is read, null if there was none.
  const storedConsent =
    chosenConsent ??
    (cookieValue === undefined
      ? undefined
      : parseConsentCookieValue(cookieValue ?? undefined));

  const policies = COOKIE_CONSENT_POLICIES.map((policy) => {
    const consent = storedConsent?.find((c) => c.policyId === policy.policyId);
    return consent ? { ...policy, consentState: consent.consentState } : policy;
  });

  const onConsentChange = (consents: Consent[]) => {
    writeStoredConsent(consents);
    // The settings modal re-reads `policies` each time it opens.
    setChosenConsent(consents);
    applyConsentChoice(isStatisticsGranted(consents));
  };

  return (
    <OakCookieConsentProvider
      policyConsents={policies}
      onConsentChange={onConsentChange}
    >
      {children}
      <ShowBannerOnFirstVisit show={storedConsent === null} />
    </OakCookieConsentProvider>
  );
}
