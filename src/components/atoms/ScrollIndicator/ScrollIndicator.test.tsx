import { describe, expect, test } from "vitest";

import ScrollIndicator from ".";

import { renderWithTheme } from "@/utils/test";

const thumbOf = (container: HTMLElement) =>
  container.querySelector<HTMLElement>("[data-testid=scroll-indicator-thumb]")!;

describe("ScrollIndicator", () => {
  test("is hidden from assistive technology, which scrolls the region itself", () => {
    const { getByTestId } = renderWithTheme(<ScrollIndicator progress={0} />);

    expect(getByTestId("scroll-indicator").getAttribute("aria-hidden")).toBe(
      "true",
    );
  });

  test("marks each end of the bar with a triangle", () => {
    const { container } = renderWithTheme(<ScrollIndicator progress={0} />);
    const [left, right] = container.querySelectorAll("svg");

    expect(left!.style.transform).toBe("scaleX(-1)");
    expect(right!.style.transform).toBe("");
  });

  test("draws the triangles in the designed grey", () => {
    const { container } = renderWithTheme(<ScrollIndicator progress={0} />);
    const triangles = container.querySelectorAll("svg path");

    expect(triangles).toHaveLength(2);
    for (const triangle of triangles) {
      expect(triangle.getAttribute("fill")).toBe("#808080");
    }
  });

  test.each([
    [0, "0%"],
    [0.5, "50%"],
    [1, "100%"],
  ])(
    "slides the thumb along the track at progress %s",
    (progress, position) => {
      const { container } = renderWithTheme(
        <ScrollIndicator progress={progress} />,
      );
      const thumb = thumbOf(container);

      // Offsetting by the same share of its own width keeps the thumb inside
      // the track: flush left at 0, flush right at 1.
      expect(thumb.style.left).toBe(position);
      expect(thumb.style.transform).toBe(`translateX(-${position})`);
    },
  );

  test("sizes the thumb as designed", () => {
    const { container } = renderWithTheme(<ScrollIndicator progress={0} />);
    const thumb = getComputedStyle(thumbOf(container));

    expect(thumb.width).toBe("95px");
    expect(thumb.height).toBe("7px");
  });

  test("matches snapshot", () => {
    const { baseElement } = renderWithTheme(<ScrollIndicator progress={0} />);
    expect(baseElement).toMatchSnapshot();
  });
});
