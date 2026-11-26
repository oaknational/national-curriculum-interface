import { readFileSync } from "node:fs";
import path from "node:path";

import { test, expect } from "@playwright/test";
import { xml2js, type ElementCompact } from "xml-js";

test("serves a sitemap containing public pages that return HTTP 200", async ({
  request,
}) => {
  test.setTimeout(60_000);
  const response = await request.get("/sitemap.xml", { maxRedirects: 0 });

  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toMatch(/^application\/xml\b/);

  const sitemap = xml2js(await response.text(), {
    compact: true,
  }) as ElementCompact;
  expect(sitemap.urlset._attributes.xmlns).toBe(
    "http://www.sitemaps.org/schemas/sitemap/0.9",
  );
  const urls: string[] = sitemap.urlset.url.map(
    (entry: { loc: { _text: string } }) => entry.loc._text,
  );
  expect(new Set(urls).size).toBe(urls.length);
  for (const url of urls) {
    expect(new URL(url).origin).toBe(
      process.env.EXPECTED_SITEMAP_ORIGIN ?? "http://localhost:3000",
    );
    expect(url).not.toMatch(
      /\/themes\/|\/reports\/|\/api\/|content-descriptor/,
    );
  }

  const paths = urls.map((url) => new URL(url).pathname);
  expect(paths).toEqual(
    expect.arrayContaining([
      "/",
      "/accessibility",
      "/cookie-policy",
      "/privacy-policy",
      "/terms-and-conditions",
      "/subjects/mathematics/by-keystage/overview",
      "/subjects/mathematics/by-strand/overview",
      "/subjects/mathematics/by-keystage/ks3",
      "/subjects/english/glossary",
    ]),
  );
  expect(paths.some((path) => /\/by-strand\/(?!overview$)/.test(path))).toBe(
    true,
  );
  expect(paths).not.toContain("/subjects/mathematics/glossary");
  expect(paths).not.toContain("/contact");
  expect(paths).not.toContain("/terms-of-service");

  const manifest = JSON.parse(
    readFileSync(
      path.join(process.cwd(), ".next/prerender-manifest.json"),
      "utf-8",
    ),
  ) as { routes: Record<string, unknown> };
  const publicRoutes = Object.keys(manifest.routes).filter(
    (route) =>
      !route.startsWith("/_") &&
      !route.startsWith("/markdown/") &&
      route !== "/markdown" &&
      !["/apple-icon.png", "/favicon.ico", "/icon.svg"].includes(route) &&
      route !== "/robots.txt" &&
      route !== "/sitemap.xml" &&
      route !== "/manifest.webmanifest",
  );
  expect(paths.map(decodeURIComponent).sort()).toEqual(publicRoutes.sort());

  // Check every listed URL without following redirects, in bounded batches.
  for (let index = 0; index < urls.length; index += 8) {
    await Promise.all(
      urls.slice(index, index + 8).map(async (url) => {
        const page = await request.get(new URL(url).pathname, {
          maxRedirects: 0,
        });
        expect(page.status(), url).toBe(200);
      }),
    );
  }
});
