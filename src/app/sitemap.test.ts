import { afterEach, describe, expect, test, vi } from "vitest";

import sitemap from "./sitemap";

describe("sitemap", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  test("includes public information pages and subject views", async () => {
    vi.stubEnv("NEXT_PUBLIC_BASE_URL", "https://curriculum.example.org");

    const entries = await sitemap();
    const paths = entries.map((entry) => new URL(entry.url).pathname);

    expect(paths).toContain("/");
    expect(paths).toContain("/accessibility");
    expect(paths).toContain("/subjects/mathematics/by-keystage/overview");
  });

  test("lists slugs with reserved characters as the site links to them", async () => {
    vi.stubEnv("NEXT_PUBLIC_BASE_URL", "https://curriculum.example.org");

    const urls = (await sitemap()).map((entry) => entry.url);

    expect(urls).toContain(
      "https://curriculum.example.org/subjects/relationships,-sex-and-health-education/by-keystage/overview",
    );
    // `&` is entity-escaped for the XML, and parses back to a literal `&`.
    expect(urls).toContain(
      "https://curriculum.example.org/subjects/english/by-keystage/year3&amp;4",
    );
    expect(urls.filter((url) => /%2C|%26/i.test(url))).toEqual([]);
  });
});
