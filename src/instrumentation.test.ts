import { afterEach, describe, expect, test, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  captureExceptionImmediate: vi.fn().mockResolvedValue(undefined),
  getPostHogDistinctId: vi.fn(),
  getPostHogServer: vi.fn(),
  hasStatisticsConsent: vi.fn(() => true),
}));

vi.mock("@/utils/posthog-server", () => mocks);

describe("onRequestError", () => {
  afterEach(() => {
    vi.clearAllMocks();
    vi.resetModules();
    vi.unstubAllEnvs();
  });

  test("captures Node runtime request errors with request context", async () => {
    vi.stubEnv("NEXT_RUNTIME", "nodejs");
    const error = new Error("DOCX generation failed");
    mocks.getPostHogServer.mockReturnValue({
      captureExceptionImmediate: mocks.captureExceptionImmediate,
    });
    mocks.getPostHogDistinctId.mockReturnValue("anonymous-id");
    const { onRequestError } = await import("./instrumentation");

    await onRequestError(
      error,
      {
        path: "/api/download/computing",
        method: "GET",
        headers: { cookie: "ph_test_posthog=%7B%7D" },
      },
      {
        routerKind: "App Router",
        routePath: "/api/download/[subsubject]",
        routeType: "route",
        revalidateReason: undefined,
      },
    );

    expect(mocks.captureExceptionImmediate).toHaveBeenCalledExactlyOnceWith(
      error,
      "anonymous-id",
      {
        app_env: "unknown",
        release: "unknown",
        path: "/api/download/computing",
        method: "GET",
        router_kind: "App Router",
        route_path: "/api/download/[subsubject]",
        route_type: "route",
      },
    );
  });

  test("adds the error digest so it can be joined to the browser's report", async () => {
    vi.stubEnv("NEXT_RUNTIME", "nodejs");
    vi.stubEnv("NEXT_PUBLIC_VERCEL_ENV", "production");
    vi.stubEnv("NEXT_PUBLIC_VERCEL_GIT_COMMIT_SHA", "abc123");
    const error = Object.assign(new Error("render failed"), {
      digest: "1234567",
    });
    mocks.getPostHogServer.mockReturnValue({
      captureExceptionImmediate: mocks.captureExceptionImmediate,
    });
    const { onRequestError } = await import("./instrumentation");

    await onRequestError(
      error,
      { path: "/", method: "GET", headers: {} },
      {
        routerKind: "App Router",
        routePath: "/",
        routeType: "render",
        revalidateReason: undefined,
      },
    );

    expect(mocks.captureExceptionImmediate).toHaveBeenCalledExactlyOnceWith(
      error,
      expect.anything(),
      expect.objectContaining({
        digest: "1234567",
        app_env: "production",
        release: "abc123",
      }),
    );
  });

  test("captures anonymously without statistics consent", async () => {
    vi.stubEnv("NEXT_RUNTIME", "nodejs");
    const error = new Error("render failed");
    mocks.getPostHogServer.mockReturnValue({
      captureExceptionImmediate: mocks.captureExceptionImmediate,
    });
    mocks.hasStatisticsConsent.mockReturnValueOnce(false);
    mocks.getPostHogDistinctId.mockReturnValue("anonymous-id");
    const { onRequestError } = await import("./instrumentation");

    await onRequestError(
      error,
      { path: "/", method: "GET", headers: {} },
      {
        routerKind: "App Router",
        routePath: "/",
        routeType: "render",
        revalidateReason: undefined,
      },
    );

    expect(mocks.getPostHogDistinctId).not.toHaveBeenCalled();
    expect(mocks.captureExceptionImmediate).toHaveBeenCalledExactlyOnceWith(
      error,
      undefined,
      expect.objectContaining({ path: "/" }),
    );
  });

  test("does nothing outside the Node runtime", async () => {
    vi.stubEnv("NEXT_RUNTIME", "edge");
    const { onRequestError } = await import("./instrumentation");

    await onRequestError(
      new Error("ignored"),
      { path: "/", method: "GET", headers: {} },
      {
        routerKind: "App Router",
        routePath: "/",
        routeType: "render",
        revalidateReason: undefined,
      },
    );

    expect(mocks.getPostHogServer).not.toHaveBeenCalled();
  });
});
