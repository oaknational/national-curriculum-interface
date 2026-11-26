import { describe, expect, test } from "vitest";

import nextConfig from "../../next.config";

describe("nextConfig", () => {
  test("enables styled-components compiler support for stable SSR class names", () => {
    expect(nextConfig.compiler).toMatchObject({
      styledComponents: true,
    });
  });

  test("redirects the three subject landing routes without rendering a page", async () => {
    const redirects = await nextConfig.redirects?.();

    expect(redirects).toEqual([
      {
        source: "/subjects/:subjectSlug",
        destination: "/subjects/:subjectSlug/by-keystage/overview",
        permanent: false,
      },
      {
        source: "/subjects/:subjectSlug/by-keystage",
        destination: "/subjects/:subjectSlug/by-keystage/overview",
        permanent: false,
      },
      {
        source: "/subjects/:subjectSlug/by-strand",
        destination: "/subjects/:subjectSlug/by-strand/overview",
        permanent: false,
      },
    ]);
  });
});
