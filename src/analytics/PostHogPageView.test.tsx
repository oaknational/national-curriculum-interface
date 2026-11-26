import { render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";

import { PostHogPageView } from "./PostHogPageView";

const mocks = vi.hoisted(() => ({
  capture: vi.fn(),
  pathname: "/subjects/computing/by-strand/programming",
  searchParams: new URLSearchParams(),
}));

vi.mock("posthog-js", () => ({
  default: { capture: mocks.capture },
}));

vi.mock("next/navigation", () => ({
  usePathname: () => mocks.pathname,
  useSearchParams: () => mocks.searchParams,
}));

const TITLE = "Computing | Digital national curriculum";
const REFERRER = "https://example.org/previous-page";
function renderPageView() {
  return render(<PostHogPageView />);
}

describe("PostHogPageView", () => {
  beforeEach(() => {
    document.title = TITLE;
    Object.defineProperty(document, "referrer", {
      configurable: true,
      value: REFERRER,
    });
  });

  afterEach(() => {
    vi.clearAllMocks();
    mocks.pathname = "/subjects/computing/by-strand/programming";
    mocks.searchParams = new URLSearchParams();
  });

  test("captures a page view for each new page, leaving page details to before_send", () => {
    const { rerender } = renderPageView();

    expect(mocks.capture).toHaveBeenCalledExactlyOnceWith("$pageview");
    mocks.pathname = "/accessibility";
    rerender(<PostHogPageView />);

    expect(mocks.capture).toHaveBeenCalledTimes(2);
  });

  test("does not capture again when only filters or descriptor modal URL suffixes change", () => {
    const { rerender } = renderPageView();

    mocks.searchParams = new URLSearchParams("subStrand=algorithms");
    rerender(<PostHogPageView />);
    mocks.pathname =
      "/subjects/computing/by-strand/programming/content-descriptor/1A-01";
    rerender(<PostHogPageView />);

    expect(mocks.capture).toHaveBeenCalledExactlyOnceWith("$pageview");
  });

  test("captures the initial page view again after an observer remount", () => {
    const firstMount = renderPageView();
    firstMount.unmount();
    mocks.capture.mockClear();

    renderPageView();

    expect(mocks.capture).toHaveBeenCalledExactlyOnceWith("$pageview");
  });
});
