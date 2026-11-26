import { afterEach, describe, test, expect, vi } from "vitest";

import NotFound from ".";

import { renderWithTheme } from "@/utils/test";

const trackMock = vi.hoisted(() => vi.fn());

vi.mock("@/analytics/track", () => ({ track: trackMock }));

describe("NotFound", () => {
  afterEach(() => {
    trackMock.mockClear();
  });

  test("reports the 404 once, with its variant", () => {
    const { rerender } = renderWithTheme(<NotFound />);
    rerender(<NotFound />);

    expect(trackMock).toHaveBeenCalledExactlyOnceWith("not_found_viewed", {
      not_found_variant: "page",
    });
  });

  test("reports a missing descriptor as the descriptor variant", () => {
    renderWithTheme(<NotFound variant="descriptor_modal" />);

    expect(trackMock).toHaveBeenCalledExactlyOnceWith("not_found_viewed", {
      not_found_variant: "descriptor_modal",
    });
  });

  test("matches snapshot", () => {
    const { baseElement } = renderWithTheme(<NotFound />);

    expect(baseElement).toMatchSnapshot();
  });

  test("renders title and subtitle with correct text", () => {
    const { getByRole } = renderWithTheme(<NotFound />);
    const heading = getByRole("heading", { level: 1 });
    const subheading = getByRole("heading", { level: 2 });

    expect(heading.textContent).toBe("404");
    expect(subheading.textContent).toBe("Page Not Found");
  });

  test("renders portable text content", () => {
    const { baseElement, getByRole } = renderWithTheme(<NotFound />);
    const link = getByRole("link", { name: "browse from the homepage" });

    expect(baseElement.textContent).toContain(
      "If you entered a web address, check it is correct.",
    );
    expect(baseElement.textContent).toContain("browse from the homepage");
    expect(link.getAttribute("href")).toBe("/");
  });
});
