import type { Instrumentation } from "next";

export function register() {}

export const onRequestError: Instrumentation.onRequestError = async (
  error,
  request,
  context,
) => {
  if (process.env.NEXT_RUNTIME !== "nodejs") return;

  const { getPostHogDistinctId, getPostHogServer, hasStatisticsConsent } =
    await import("@/utils/posthog-server");
  const posthog = getPostHogServer();
  if (!posthog) return;

  // Errors are always reported, but only linked to the user's PostHog
  // identity with statistics consent. Without a distinct ID, posthog-node
  // sends the event anonymously with no person profile.
  const distinctId = hasStatisticsConsent(request.headers.cookie)
    ? getPostHogDistinctId(request.headers.cookie)
    : undefined;

  const { releaseProperties } = await import("@/utils/posthog");
  const digest = errorDigest(error);

  await posthog.captureExceptionImmediate(error, distinctId, {
    ...releaseProperties(),
    // The browser's error page reports the same digest, joining the two.
    ...(digest && { digest }),
    path: request.path,
    method: request.method,
    router_kind: context.routerKind,
    route_path: context.routePath,
    route_type: context.routeType,
  });
};

function errorDigest(error: unknown) {
  return error && typeof error === "object" && "digest" in error
    ? String(error.digest)
    : undefined;
}
