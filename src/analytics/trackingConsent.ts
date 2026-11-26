import posthog from "posthog-js";

import { capturePageView } from "./pageview";

/**
 * Syncs PostHog with the consent cookie, which wins over PostHog's own stored
 * flag. Returns `true` only when this call opted in.
 */
export function applyTrackingConsent(granted: boolean) {
  if (!posthog.__loaded) return false;

  if (granted) {
    // Opting in captures an $opt_in event, so only do it on a change.
    if (posthog.has_opted_in_capturing()) return false;
    posthog.opt_in_capturing();
    return true;
  }

  if (!posthog.has_opted_out_capturing()) posthog.opt_out_capturing();
  return false;
}

/** On opt-in, records the page that was viewed while capture was off. */
export function applyConsentChoice(granted: boolean) {
  if (applyTrackingConsent(granted)) {
    capturePageView();
  }
}
