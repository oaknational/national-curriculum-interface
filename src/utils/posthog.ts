import type { BeforeSendFn, PostHogConfig } from "posthog-js";

import { routeContext } from "@/analytics/routeContext";

export const DEFAULT_POSTHOG_HOST = "https://eu.i.posthog.com";

const NOISY_EXCEPTION_MESSAGES = new Set([
  "ResizeObserver loop completed with undelivered notifications",
  "ResizeObserver loop limit exceeded",
]);

export type PosthogConfig = {
  apiKey: string;
  options: Partial<PostHogConfig>;
};

/**
 * Vercel exposes these to the browser at build time. Without them, only a
 * local dev server reports "development"; any other build reports "unknown"
 * so a missing variable can't pass production traffic off as dev.
 */
export function releaseProperties() {
  return {
    app_env:
      process.env.NEXT_PUBLIC_VERCEL_ENV ||
      (process.env.NODE_ENV === "development" ? "development" : "unknown"),
    release: process.env.NEXT_PUBLIC_VERCEL_GIT_COMMIT_SHA || "unknown",
  };
}

/**
 * Adds route context, read from the URL captured with the event, and the
 * release. These override any event property of the same name, so events
 * never set `page_type`, `subject`, `sub_subject`, `page_path` and so on.
 */
export function enrichPropertiesWithRouteContext<
  T extends Record<string, unknown>,
>(properties: T) {
  const currentUrl = properties.$current_url;
  const pageContext =
    typeof currentUrl === "string"
      ? {
          ...routeContext(currentUrl),
          page_path: new URL(currentUrl).pathname,
        }
      : {};

  return {
    ...properties,
    ...pageContext,
    ...releaseProperties(),
  };
}

const enrichEventWithRouteContext: BeforeSendFn = (event) => {
  if (!event) return event;

  if (
    event.event === "$exception" &&
    isNoisyBrowserException(event.properties)
  ) {
    return null;
  }

  event.properties = enrichPropertiesWithRouteContext(event.properties);
  return event;
};

function isNoisyBrowserException(properties: Record<string, unknown>) {
  const exceptionList = properties.$exception_list;
  if (!Array.isArray(exceptionList)) return false;

  return exceptionList.some((exception) => {
    if (!exception || typeof exception !== "object") return false;

    const { type, value } = exception as Record<string, unknown>;
    return (
      type === "ChunkLoadError" ||
      (typeof value === "string" &&
        (NOISY_EXCEPTION_MESSAGES.has(value) ||
          /^Loading chunk .+ failed/.test(value)))
    );
  });
}

/**
 * Builds the posthog-js init config from environment variables.
 *
 * Returns `null` when `NEXT_PUBLIC_POSTHOG_API_KEY` is unset or empty, which
 * is the supported "off" state for local dev, CI and tests.
 */
export function getPosthogConfig(): PosthogConfig | null {
  const apiKey = process.env.NEXT_PUBLIC_POSTHOG_API_KEY;
  if (!apiKey) {
    return null;
  }

  return {
    apiKey,
    options: {
      api_host:
        process.env.NEXT_PUBLIC_POSTHOG_API_HOST || DEFAULT_POSTHOG_HOST,
      autocapture: true,
      rageclick: true,
      capture_exceptions: {
        capture_unhandled_errors: true,
        capture_unhandled_rejections: true,
        capture_console_errors: false,
      },
      // Page views are captured with the controlled route context observer.
      capture_pageview: false,
      capture_pageleave: true,
      disable_session_recording: true,
      // Unused, and would send an anonymous ID before consent.
      advanced_disable_flags: true,
      // Also needs "Web vitals autocapture" on in the PostHog project.
      capture_performance: {
        web_vitals: true,
        network_timing: false,
        web_vitals_allowed_metrics: ["LCP", "INP", "CLS", "FCP"],
      },
      // Nothing is captured or stored until the user grants statistics
      // consent; instrumentation-client.ts applies the stored choice.
      opt_out_capturing_by_default: true,
      opt_out_persistence_by_default: true,
      persistence: "localStorage+cookie",
      debug: process.env.NEXT_PUBLIC_POSTHOG_DEBUG === "true",
      before_send: enrichEventWithRouteContext,
    },
  };
}
