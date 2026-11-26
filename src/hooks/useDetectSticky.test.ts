import { act, renderHook } from "@testing-library/react";
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  Mock,
  test,
  vi,
} from "vitest";

import useDetectSticky from "./useDetectSticky";

describe("useDetectSticky", () => {
  const ref = { current: null };

  let observerCallback: Mock;

  beforeEach(() => {
    vi.stubGlobal(
      "IntersectionObserver",
      class MockIntersectionObserver {
        constructor(callback: Mock) {
          observerCallback = callback;
        }
      },
    );
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  test("initial render - isSticky is false ", () => {
    const { result } = renderHook(() => useDetectSticky(ref));
    expect(result.current.isSticky).toBe(false);
  });

  test("sets isSticky to true when intersection ratio < 1", () => {
    const { result } = renderHook(() => useDetectSticky(ref));

    act(() => {
      observerCallback([{ intersectionRatio: 0.5 }]);
    });

    expect(result.current.isSticky).toBe(true);
  });

  test("sets isSticky to false when intersection ratio === 1", () => {
    const { result } = renderHook(() => useDetectSticky(ref));

    act(() => {
      observerCallback([{ intersectionRatio: 1 }]);
    });

    expect(result.current.isSticky).toBe(false);
  });
});
