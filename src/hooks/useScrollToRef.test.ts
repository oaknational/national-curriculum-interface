import { act, renderHook } from "@testing-library/react";
import { RefObject } from "react";
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";

import useScrollToRef from "./useScrollToRef";

const nextFrame = () =>
  new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));

describe("useScrollToRef", () => {
  const originalScrollTo = window.scrollTo;

  beforeEach(() => {
    Object.defineProperty(window, "scrollTo", {
      configurable: true,
      writable: true,
      value: vi.fn(),
    });
  });

  afterEach(() => {
    Object.defineProperty(window, "scrollTo", {
      configurable: true,
      writable: true,
      value: originalScrollTo,
    });
  });

  test("scrolls to the top on initial render", () => {
    renderHook(() =>
      useScrollToRef(
        ["initial"],
        { current: null } as RefObject<HTMLElement | null>,
        10,
      ),
    );

    expect(window.scrollTo).toHaveBeenCalledWith({
      left: 0,
      top: 0,
      behavior: "instant",
    });
  });

  test("scrolls the target below the stacked header when deps change", () => {
    let mockScrollY = 100;
    Object.defineProperty(window, "scrollY", {
      configurable: true,
      get: () => mockScrollY,
    });

    const mockScrollToElement = {
      getBoundingClientRect: vi.fn(() => ({ top: 50 })),
    };
    const scrollToRef = {
      current: mockScrollToElement,
    } as unknown as RefObject<HTMLElement | null>;

    const { rerender } = renderHook(
      ({ deps }) => useScrollToRef(deps, scrollToRef, 10),
      { initialProps: { deps: ["foo"] } },
    );

    act(() => {
      rerender({ deps: ["bar"] });
    });

    expect(window.scrollTo).toHaveBeenLastCalledWith({
      left: 0,
      top: 140,
      behavior: "instant",
    });

    mockScrollY = 10;

    act(() => {
      rerender({ deps: ["baz"] });
    });

    expect(window.scrollTo).toHaveBeenCalledTimes(2);
  });

  test("keeps the scroll position when only the stacked header's height changes", () => {
    // Scrolled well past the target, as during a jump to a section.
    Object.defineProperty(window, "scrollY", {
      configurable: true,
      get: () => 2000,
    });
    const scrollToRef = {
      current: { getBoundingClientRect: () => ({ top: -1700 }) },
    } as unknown as RefObject<HTMLElement | null>;

    const { rerender } = renderHook(
      ({ offset }) => useScrollToRef(["ks3"], scrollToRef, offset),
      { initialProps: { offset: 120 } },
    );

    // The sticky title shrinks once the page scrolls under it.
    act(() => {
      rerender({ offset: 96 });
    });

    expect(window.scrollTo).toHaveBeenCalledTimes(1);
  });

  describe("with a section in the URL hash", () => {
    let section: HTMLElement;

    beforeEach(() => {
      section = document.createElement("div");
      section.id = "number-and-algebra-calculation";
      section.scrollIntoView = vi.fn();
      document.body.append(section);
      history.replaceState(null, "", "/ks3#number-and-algebra-calculation");
    });

    afterEach(() => {
      section.remove();
      history.replaceState(null, "", "/");
    });

    test("doesn't scroll to the top on initial render", () => {
      renderHook(() =>
        useScrollToRef(
          ["ks3"],
          { current: null } as RefObject<HTMLElement | null>,
          undefined,
        ),
      );

      expect(window.scrollTo).not.toHaveBeenCalled();
    });

    test("scrolls the section into view once the stacked header is measured", async () => {
      const { rerender } = renderHook(
        ({ offset }) =>
          useScrollToRef(
            ["ks3"],
            { current: null } as RefObject<HTMLElement | null>,
            offset,
          ),
        { initialProps: { offset: undefined as number | undefined } },
      );

      // Its scroll margin, which clears the header, isn't known until now.
      await nextFrame();
      expect(section.scrollIntoView).not.toHaveBeenCalled();

      act(() => {
        rerender({ offset: 120 });
      });
      act(() => {
        rerender({ offset: 96 });
      });
      await nextFrame();

      expect(section.scrollIntoView).toHaveBeenCalledExactlyOnceWith({
        behavior: "instant",
      });
    });

    test("finds a section whose id the browser percent-encoded", async () => {
      section.id = "families,-relationships";
      history.replaceState(null, "", "/ks3#families%2C-relationships");

      renderHook(() =>
        useScrollToRef(
          ["ks3"],
          { current: null } as RefObject<HTMLElement | null>,
          120,
        ),
      );
      await nextFrame();

      expect(window.scrollTo).not.toHaveBeenCalled();
      expect(section.scrollIntoView).toHaveBeenCalledOnce();
    });

    test("scrolls to the top when the hash names nothing on the page", () => {
      history.replaceState(null, "", "/ks3#not-a-section");

      renderHook(() =>
        useScrollToRef(
          ["ks3"],
          { current: null } as RefObject<HTMLElement | null>,
          120,
        ),
      );

      expect(window.scrollTo).toHaveBeenCalledWith({
        left: 0,
        top: 0,
        behavior: "instant",
      });
      expect(section.scrollIntoView).not.toHaveBeenCalled();
    });
  });
});
