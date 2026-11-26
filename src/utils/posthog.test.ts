import { afterEach, describe, expect, test, vi } from "vitest";

import { enrichPropertiesWithRouteContext, getPosthogConfig } from "./posthog";

import { setSubjectMap } from "@/analytics/subjectMap";

function getBeforeSend() {
  const beforeSend = getPosthogConfig()?.options.before_send;
  if (!beforeSend || Array.isArray(beforeSend)) {
    throw new Error("Expected one before_send handler");
  }

  return beforeSend;
}

describe("getPosthogConfig", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  test("returns null when the API key is unset", () => {
    vi.stubEnv("NEXT_PUBLIC_POSTHOG_API_KEY", "");

    expect(getPosthogConfig()).toBeNull();
  });

  test("returns null when the API key is an empty string", () => {
    vi.stubEnv("NEXT_PUBLIC_POSTHOG_API_KEY", "");

    expect(getPosthogConfig()).toBeNull();
  });

  test("returns the key and default options when only the key is set", () => {
    vi.stubEnv("NEXT_PUBLIC_POSTHOG_API_KEY", "phc_test");

    expect(getPosthogConfig()).toEqual({
      apiKey: "phc_test",
      options: {
        api_host: "https://eu.i.posthog.com",
        autocapture: true,
        rageclick: true,
        capture_exceptions: {
          capture_unhandled_errors: true,
          capture_unhandled_rejections: true,
          capture_console_errors: false,
        },
        capture_pageview: false,
        capture_pageleave: true,
        disable_session_recording: true,
        advanced_disable_flags: true,
        capture_performance: {
          web_vitals: true,
          network_timing: false,
          web_vitals_allowed_metrics: ["LCP", "INP", "CLS", "FCP"],
        },
        opt_out_capturing_by_default: true,
        opt_out_persistence_by_default: true,
        persistence: "localStorage+cookie",
        debug: false,
        before_send: expect.any(Function),
      },
    });
  });

  test("drops known browser-noise exception events", () => {
    vi.stubEnv("NEXT_PUBLIC_POSTHOG_API_KEY", "phc_test");
    const beforeSend = getBeforeSend();

    expect(
      beforeSend?.({
        event: "$exception",
        uuid: "exception-noise",
        properties: {
          $exception_list: [
            {
              type: "ResizeObserver loop limit exceeded",
              value: "ResizeObserver loop limit exceeded",
            },
          ],
        },
      }),
    ).toBeNull();
  });

  test("keeps ordinary exception events", () => {
    vi.stubEnv("NEXT_PUBLIC_POSTHOG_API_KEY", "phc_test");
    const beforeSend = getBeforeSend();
    const event = {
      event: "$exception",
      uuid: "ordinary-exception",
      properties: {
        $exception_list: [{ type: "TypeError", value: "Unexpected failure" }],
      },
    } as const;

    expect(beforeSend?.(event)).toBe(event);
  });

  test("uses NEXT_PUBLIC_POSTHOG_API_HOST when set", () => {
    vi.stubEnv("NEXT_PUBLIC_POSTHOG_API_KEY", "phc_test");
    vi.stubEnv("NEXT_PUBLIC_POSTHOG_API_HOST", "https://ingest.example.com");

    const config = getPosthogConfig();

    expect(config?.options.api_host).toBe("https://ingest.example.com");
  });

  test("enables debug only when NEXT_PUBLIC_POSTHOG_DEBUG is exactly 'true'", () => {
    vi.stubEnv("NEXT_PUBLIC_POSTHOG_API_KEY", "phc_test");
    vi.stubEnv("NEXT_PUBLIC_POSTHOG_DEBUG", "true");

    expect(getPosthogConfig()?.options.debug).toBe(true);

    vi.stubEnv("NEXT_PUBLIC_POSTHOG_DEBUG", "1");

    expect(getPosthogConfig()?.options.debug).toBe(false);
  });

  test("uses each event's current URL rather than persisted route context", () => {
    const filteredProperties = enrichPropertiesWithRouteContext({
      $current_url:
        "https://example.test/subjects/computing/by-strand/programming?subStrand=algorithms",
    });
    const clearedFilterProperties = enrichPropertiesWithRouteContext({
      $current_url:
        "https://example.test/subjects/computing/by-strand/programming",
      filter_value: "all",
    });

    expect(filteredProperties).toMatchObject({
      page_path: "/subjects/computing/by-strand/programming",
      sub_strand: "algorithms",
    });
    expect(clearedFilterProperties).toMatchObject({
      page_path: "/subjects/computing/by-strand/programming",
      filter_value: "all",
    });
    expect(clearedFilterProperties).not.toHaveProperty("sub_strand");
  });

  test("route context and release properties override an event's own", () => {
    vi.stubEnv("NEXT_PUBLIC_VERCEL_ENV", "production");
    vi.stubEnv("NEXT_PUBLIC_VERCEL_GIT_COMMIT_SHA", "abc123");

    const properties = enrichPropertiesWithRouteContext({
      $current_url: "https://example.test/subjects/reading/by-strand/overview",
      view_mode: "by_keystage",
      sub_subject: "not-this",
      release: "not-this",
      link_text: "kept",
    });

    expect(properties).toMatchObject({
      view_mode: "by_strand",
      sub_subject: "reading",
      release: "abc123",
      app_env: "production",
      link_text: "kept",
    });
  });

  test("reports the parent subject alongside the sub-subject", () => {
    setSubjectMap(new Map([["reading", "english"]]));

    expect(
      enrichPropertiesWithRouteContext({
        $current_url:
          "https://example.test/subjects/reading/by-keystage/overview",
      }),
    ).toMatchObject({ subject: "english", sub_subject: "reading" });

    setSubjectMap(new Map());
  });

  test("adds release properties even without a current URL", () => {
    expect(enrichPropertiesWithRouteContext({})).toEqual({
      app_env: "unknown",
      release: "unknown",
    });
  });

  test("reports development only from a local dev server", () => {
    vi.stubEnv("NODE_ENV", "development");

    expect(enrichPropertiesWithRouteContext({})).toMatchObject({
      app_env: "development",
    });
  });

  test("enriches web vitals events and does not drop them", () => {
    vi.stubEnv("NEXT_PUBLIC_POSTHOG_API_KEY", "phc_test");
    const beforeSend = getBeforeSend();

    const event = beforeSend({
      event: "$web_vitals",
      uuid: "vitals",
      properties: {
        $current_url: "https://example.test/subjects/computing/by-keystage/ks3",
        $web_vitals_LCP_value: 1800,
      },
    });

    expect(event?.properties).toMatchObject({
      $web_vitals_LCP_value: 1800,
      page_type: "curriculum",
      sub_subject: "computing",
      key_stage: "ks3",
      release: "unknown",
    });
  });
});
