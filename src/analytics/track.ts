import posthog from "posthog-js";

import type { AnalyticsEventName, AnalyticsEvents } from "./events";
import { parentSubjectOf } from "./subjectMap";

export type { AnalyticsEventName, AnalyticsEvents } from "./events";

export type ExceptionProperties = Partial<{
  digest: string;
  operation: string;
}>;

/**
 * External links are reduced to origin and path, and other schemes (mailto:,
 * tel:) to the scheme alone, so no query string or address is sent.
 */
function navigationProperties(linkUrl: string) {
  if (linkUrl.startsWith("#")) {
    return {
      link_type: "anchor" as const,
    };
  }

  const destination = new URL(linkUrl, window.location.href);
  if (!destination.protocol.startsWith("http")) {
    return { link_type: "external" as const, link_url: destination.protocol };
  }
  if (destination.origin !== window.location.origin) {
    return {
      link_type: "external" as const,
      link_url: `${destination.origin}${destination.pathname}`,
    };
  }

  return {
    link_type: "internal" as const,
    destination_page: destination.pathname,
    is_current_page: destination.pathname === window.location.pathname,
  };
}

function linkProperties(properties: object) {
  if (!("link_url" in properties) || typeof properties.link_url !== "string") {
    return {};
  }
  try {
    return navigationProperties(properties.link_url);
  } catch {
    // A malformed URL loses its link details, not the event. It can't be
    // reduced to origin and path, so it isn't sent at all.
    return { link_url: "" };
  }
}

function destinationSubject(properties: object) {
  if (
    !("destination_sub_subject" in properties) ||
    typeof properties.destination_sub_subject !== "string"
  ) {
    return {};
  }
  const subject = parentSubjectOf(properties.destination_sub_subject);
  return subject ? { destination_subject: subject } : {};
}

/**
 * Captures a whitelisted interaction event when the configured browser client
 * has finished loading. This is deliberately safe to call in local builds and
 * tests, where analytics is normally disabled.
 */
export function track<E extends AnalyticsEventName>(
  event: E,
  properties: AnalyticsEvents[E],
) {
  if (!posthog.__loaded) return;

  try {
    posthog.capture(event, {
      ...properties,
      ...linkProperties(properties),
      ...destinationSubject(properties),
    });
  } catch {
    // Analytics must never disrupt a user interaction.
  }
}

/**
 * Reports an unexpected error handled by application code. Like `track`, it is
 * safe to call while analytics is disabled or unavailable.
 */
export function captureException(
  error: unknown,
  properties?: ExceptionProperties,
) {
  if (!posthog.__loaded) return;

  try {
    posthog.captureException(error, properties);
  } catch {
    // Analytics must never disrupt error handling.
  }
}
