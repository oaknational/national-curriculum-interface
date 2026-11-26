import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";

import { useScrollHash } from "./useScrollHash";

type ObserverInstance = {
  callback: IntersectionObserverCallback;
  observe: ReturnType<typeof vi.fn>;
  disconnect: ReturnType<typeof vi.fn>;
};

describe("useScrollHash", () => {
  const observerInstances: ObserverInstance[] = [];

  beforeEach(() => {
    vi.useFakeTimers();
    observerInstances.length = 0;
    document.body.innerHTML = '<section id="section-1"></section>';
    history.replaceState(null, "", "/");

    class MockIntersectionObserver {
      callback: IntersectionObserverCallback;
      observe = vi.fn();
      unobserve = vi.fn();
      disconnect = vi.fn();

      constructor(callback: IntersectionObserverCallback) {
        this.callback = callback;
        observerInstances.push(this);
      }
    }

    global.IntersectionObserver =
      MockIntersectionObserver as unknown as typeof IntersectionObserver;
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  test("does not observe or update the hash when disabled", () => {
    renderHook(() => useScrollHash(["section-1"], { enabled: false }));

    expect(observerInstances).toHaveLength(0);
    expect(window.location.hash).toEqual("");
  });

  test("clears pending hash updates when disabled", () => {
    const { rerender } = renderHook(
      ({ enabled }) => useScrollHash(["section-1"], { enabled }),
      { initialProps: { enabled: true } },
    );
    const observer = observerInstances[0]!;

    act(() => {
      window.dispatchEvent(new Event("scroll"));
    });
    expect(vi.getTimerCount()).toEqual(1);

    act(() => {
      rerender({ enabled: false });
      vi.runAllTimers();
    });

    expect(observer.disconnect).toHaveBeenCalled();
    expect(vi.getTimerCount()).toEqual(0);
    expect(window.location.hash).toEqual("");
  });
});
