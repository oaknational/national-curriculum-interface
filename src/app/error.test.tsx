import { fireEvent, screen } from "@testing-library/react";
import { afterEach, describe, expect, test, vi } from "vitest";

import ErrorPage from "./error";

import { renderWithTheme } from "@/utils/test";

const mocks = vi.hoisted(() => ({
  captureException: vi.fn(),
  track: vi.fn(),
}));

vi.mock("@/analytics/track", () => ({
  captureException: mocks.captureException,
  track: mocks.track,
}));

describe("route error boundary", () => {
  afterEach(() => vi.clearAllMocks());

  test("captures the error digest once and retries on request", () => {
    const reset = vi.fn();
    const error = Object.assign(new Error("render failed"), {
      digest: "next-digest",
    });

    renderWithTheme(<ErrorPage error={error} reset={reset} />);

    expect(mocks.captureException).toHaveBeenCalledExactlyOnceWith(error, {
      digest: "next-digest",
    });

    fireEvent.click(screen.getByRole("button", { name: "Try again" }));

    expect(mocks.track).toHaveBeenCalledExactlyOnceWith(
      "error_retry_selected",
      {
        digest: "next-digest",
      },
    );
    expect(reset).toHaveBeenCalledExactlyOnceWith();
  });
});
