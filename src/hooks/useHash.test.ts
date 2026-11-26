import { act, renderHook } from "@testing-library/react";
import { describe, expect, test } from "vitest";

import useHash from "./useHash";

describe("useHash", () => {
  test("initial render", () => {
    window.location.hash = "#initial";
    const { result } = renderHook(() => useHash());
    expect(result.current).toEqual("initial");
  });

  test("on change", () => {
    window.location.hash = "#initial";
    const { result, rerender } = renderHook(() => useHash());
    expect(result.current).toEqual("initial");

    window.location.hash = "#updated";
    act(() => {
      window.dispatchEvent(new Event("hashchange"));
    });
    rerender();
    expect(result.current).toEqual("updated");
  });
});
