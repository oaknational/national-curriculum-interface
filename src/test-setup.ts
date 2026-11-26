import { vi } from "vitest";

// Override this with `TEST_ALLOW_LOGGING=1` if you want logs locally
if (process.env.TEST_ALLOW_LOGGING !== "1") {
  (["log", "info", "error", "warn", "debug"] as const).forEach((type) => {
    console[type] = (message) => {
      throw new Error(
        `Failed: We don't allow console.${type} while running tests!\n\n${message}\n\nIf you'd like to enable logging for testing, prefix with TEST_ALLOW_LOGGING=1`,
      );
    };
  });
}

class MockIntersectionObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}

class MockResizeObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}

vi.mock(import("@oaknational/oak-components"), async (importOriginal) => {
  const mod = await importOriginal();
  return {
    ...mod,
    useMediaQuery: vi.fn(),
  };
});

vi.mock("next/navigation", () => ({
  useRouter: () => ({
    replace: vi.fn(),
    push: vi.fn(),
    refresh: vi.fn(),
    prefetch: vi.fn(),
    back: vi.fn(),
    forward: vi.fn(),
  }),
  usePathname: vi.fn(() => "/"),
  useParams: vi.fn(() => ({})),
  useSearchParams: vi.fn(() => new URLSearchParams()),
}));

global.IntersectionObserver =
  MockIntersectionObserver as unknown as typeof IntersectionObserver;

global.ResizeObserver = MockResizeObserver as unknown as typeof ResizeObserver;

if (typeof window !== "undefined") {
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  });

  Object.defineProperty(window, "scrollTo", {
    writable: true,
    value: vi.fn(),
  });
}
