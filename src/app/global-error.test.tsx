import { fireEvent, render, screen } from "@testing-library/react";
import { ReactNode } from "react";
import { afterEach, describe, expect, test, vi } from "vitest";

import { GlobalErrorContent } from "./global-error";

const mocks = vi.hoisted(() => ({
  captureException: vi.fn(),
  track: vi.fn(),
}));

vi.mock("@/analytics/track", () => ({
  captureException: mocks.captureException,
  track: mocks.track,
}));

vi.mock("next/font/google", () => ({
  Lexend: () => ({ className: "lexend" }),
}));

vi.mock("./styles", () => ({
  default: ({ children }: { children: ReactNode }) => children,
}));

describe("global error boundary", () => {
  afterEach(() => vi.clearAllMocks());

  test("captures the root-layout error digest and retries on request", () => {
    const reset = vi.fn();
    const error = Object.assign(new Error("root layout failed"), {
      digest: "root-digest",
    });

    render(<GlobalErrorContent error={error} reset={reset} />);

    expect(mocks.captureException).toHaveBeenCalledExactlyOnceWith(error, {
      digest: "root-digest",
    });

    fireEvent.click(screen.getByRole("button", { name: "Try again" }));

    expect(mocks.track).toHaveBeenCalledExactlyOnceWith(
      "error_retry_selected",
      {
        digest: "root-digest",
      },
    );
    expect(reset).toHaveBeenCalledExactlyOnceWith();
  });
});
