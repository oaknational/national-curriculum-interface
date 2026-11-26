import { act, renderHook } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";

import useStack from "./useStack";

afterEach(() => vi.unstubAllGlobals());

test("retains the same offsets when a header mutation does not change its height", () => {
  let onMutation: () => void = () => {};
  vi.stubGlobal(
    "MutationObserver",
    class {
      constructor(callback: () => void) {
        onMutation = callback;
      }
      observe() {}
      disconnect() {}
    },
  );
  const element = document.createElement("div");
  let height = 72;
  element.getBoundingClientRect = () => ({ height }) as DOMRect;
  const refs = [
    { current: element },
    { current: document.createElement("div") },
  ];
  const { result } = renderHook(() => useStack(refs));
  const initial = result.current;
  act(() => onMutation());
  expect(result.current).toBe(initial);
  height = 96;
  act(() => onMutation());
  expect(result.current).toEqual([0, 96]);
});
