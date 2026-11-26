import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";

import useHorizontalScroll from "./useHorizontalScroll";

// jsdom does no layout, so each element's sizes are set by hand.
function scroller({
  scrollWidth,
  clientWidth,
}: {
  scrollWidth: number;
  clientWidth: number;
}) {
  const element = document.createElement("div");
  Object.defineProperty(element, "scrollWidth", {
    configurable: true,
    value: scrollWidth,
  });
  Object.defineProperty(element, "clientWidth", {
    configurable: true,
    value: clientWidth,
  });
  return element;
}

function scrollTo(element: HTMLElement, scrollLeft: number) {
  act(() => {
    element.scrollLeft = scrollLeft;
    element.dispatchEvent(new Event("scroll"));
  });
}

describe("useHorizontalScroll", () => {
  let resize: () => void;
  const disconnect = vi.fn();

  beforeEach(() => {
    vi.stubGlobal(
      "ResizeObserver",
      class {
        constructor(callback: () => void) {
          resize = callback;
        }
        observe() {}
        disconnect = disconnect;
      },
    );
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    disconnect.mockClear();
  });

  test("reports no overflow when the content fits", () => {
    const element = scroller({ scrollWidth: 300, clientWidth: 300 });
    const { result } = renderHook(() =>
      useHorizontalScroll({ current: element }),
    );

    expect(result.current).toEqual({
      overflows: false,
      progress: 0,
      canScrollLeft: false,
      canScrollRight: false,
    });
  });

  test("reports overflow, starting at the left edge", () => {
    const element = scroller({ scrollWidth: 640, clientWidth: 300 });
    const { result } = renderHook(() =>
      useHorizontalScroll({ current: element }),
    );

    expect(result.current).toEqual({
      overflows: true,
      progress: 0,
      canScrollLeft: false,
      canScrollRight: true,
    });
  });

  test("tracks how far the content has scrolled", () => {
    const element = scroller({ scrollWidth: 640, clientWidth: 300 });
    const { result } = renderHook(() =>
      useHorizontalScroll({ current: element }),
    );

    scrollTo(element, 170);
    expect(result.current.progress).toBe(0.5);

    scrollTo(element, 340);
    expect(result.current.progress).toBe(1);
  });

  test("says which ways there is more to scroll", () => {
    const element = scroller({ scrollWidth: 640, clientWidth: 300 });
    const { result } = renderHook(() =>
      useHorizontalScroll({ current: element }),
    );

    scrollTo(element, 170);
    expect(result.current).toMatchObject({
      canScrollLeft: true,
      canScrollRight: true,
    });

    // High-density screens can stop a fraction of a pixel short of the end.
    scrollTo(element, 339.5);
    expect(result.current).toMatchObject({
      canScrollLeft: true,
      canScrollRight: false,
    });
  });

  test("keeps progress between 0 and 1 when the scroll overshoots", () => {
    const element = scroller({ scrollWidth: 640, clientWidth: 300 });
    const { result } = renderHook(() =>
      useHorizontalScroll({ current: element }),
    );

    scrollTo(element, 400);
    expect(result.current.progress).toBe(1);
  });

  test("re-measures when the element resizes", () => {
    const element = scroller({ scrollWidth: 640, clientWidth: 300 });
    const { result } = renderHook(() =>
      useHorizontalScroll({ current: element }),
    );

    Object.defineProperty(element, "clientWidth", { value: 640 });
    act(() => resize());

    expect(result.current).toEqual({
      overflows: false,
      progress: 0,
      canScrollLeft: false,
      canScrollRight: false,
    });
  });

  test("stops observing on unmount", () => {
    const element = scroller({ scrollWidth: 640, clientWidth: 300 });
    const { unmount } = renderHook(() =>
      useHorizontalScroll({ current: element }),
    );

    unmount();

    expect(disconnect).toHaveBeenCalled();
  });
});
