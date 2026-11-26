import posthog from "posthog-js";

/** Page properties are added by `before_send`. */
export function capturePageView() {
  posthog.capture("$pageview");
}
