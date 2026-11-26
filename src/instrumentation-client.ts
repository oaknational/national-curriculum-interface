import posthog from "posthog-js";

import { hasStatisticsConsent } from "@/analytics/consent";
import { applyTrackingConsent } from "@/analytics/trackingConsent";
import { getPosthogConfig } from "@/utils/posthog";

const config = getPosthogConfig();
if (config) {
  posthog.init(config.apiKey, config.options);
  // Sync with the consent cookie before anything is captured.
  applyTrackingConsent(hasStatisticsConsent(document.cookie));
}
