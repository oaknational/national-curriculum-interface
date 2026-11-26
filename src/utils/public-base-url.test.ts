import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";

import { getPublicBaseUrl } from "./public-base-url";

describe("getPublicBaseUrl", () => {
  beforeEach(() => {
    vi.stubEnv("NEXT_PUBLIC_BASE_URL", "");
    vi.stubEnv("VERCEL_PROJECT_PRODUCTION_URL", "");
    vi.stubEnv("NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL", "");
  });

  afterEach(() => vi.unstubAllEnvs());

  test("uses the explicitly configured public origin ahead of Vercel's domain", () => {
    vi.stubEnv("NEXT_PUBLIC_BASE_URL", "https://curriculum.example.org/");
    vi.stubEnv("VERCEL_PROJECT_PRODUCTION_URL", "project.vercel.app");

    expect(getPublicBaseUrl()).toBe("https://curriculum.example.org");
  });

  test("supports the local origin from .env.example", () => {
    vi.stubEnv("NEXT_PUBLIC_BASE_URL", "http://localhost:3000");

    expect(getPublicBaseUrl()).toBe("http://localhost:3000");
  });

  test("uses the production domain when the custom base URL is unset in a preview", () => {
    vi.stubEnv("VERCEL_ENV", "preview");
    vi.stubEnv("VERCEL_PROJECT_PRODUCTION_URL", "curriculum.example.org");
    vi.stubEnv("VERCEL_URL", "project-git-feature.vercel.app");

    expect(getPublicBaseUrl()).toBe("https://curriculum.example.org");
  });

  test("accepts Vercel's prefixed framework variable", () => {
    vi.stubEnv(
      "NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL",
      "curriculum.example.org",
    );

    expect(getPublicBaseUrl()).toBe("https://curriculum.example.org");
  });

  test("fails clearly without a public origin instead of using the preview hostname", () => {
    vi.stubEnv("VERCEL_URL", "project-git-feature.vercel.app");

    expect(() => getPublicBaseUrl()).toThrow(
      "Set NEXT_PUBLIC_BASE_URL or VERCEL_PROJECT_PRODUCTION_URL",
    );
  });
});
