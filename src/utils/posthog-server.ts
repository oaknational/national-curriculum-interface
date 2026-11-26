import "server-only";
import {
  cookieStoreFromHeader,
  PostHog,
  readPostHogCookie,
} from "posthog-node";

import { DEFAULT_POSTHOG_HOST } from "./posthog";

import type { CookieHeader } from "@/analytics/consent";

export { hasStatisticsConsent } from "@/analytics/consent";

let serverClient: PostHog | undefined;

export function getPostHogServer() {
  const apiKey = process.env.NEXT_PUBLIC_POSTHOG_API_KEY;
  if (!apiKey) return null;

  if (!serverClient) {
    serverClient = new PostHog(apiKey, {
      host: process.env.NEXT_PUBLIC_POSTHOG_API_HOST || DEFAULT_POSTHOG_HOST,
      flushAt: 1,
      flushInterval: 0,
    });
  }

  return serverClient;
}

function toCookieString(cookieHeader: string | string[]) {
  return Array.isArray(cookieHeader) ? cookieHeader.join("; ") : cookieHeader;
}

export function getPostHogDistinctId(cookieHeader: CookieHeader) {
  const apiKey = process.env.NEXT_PUBLIC_POSTHOG_API_KEY;
  if (!apiKey || !cookieHeader) return undefined;

  const state = readPostHogCookie(
    cookieStoreFromHeader(toCookieString(cookieHeader)),
    apiKey,
  );

  return state?.distinctId;
}
