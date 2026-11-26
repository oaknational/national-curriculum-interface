import { readFileSync } from "node:fs";
import path from "node:path";

import { test, expect } from "@playwright/test";

test("serves cached crawl rules, AI preferences and sitemap discovery at /robots.txt", async ({
  request,
}) => {
  const response = await request.get("/robots.txt", { maxRedirects: 0 });

  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toMatch(/^text\/plain\b/);
  const sitemapOrigin =
    process.env.EXPECTED_SITEMAP_ORIGIN ?? "http://localhost:3000";
  expect(await response.text()).toBe(
    "User-agent: *\n" +
      "Allow: /\n" +
      "Content-Signal: search=yes, ai-input=yes, ai-train=no\n\n" +
      `Sitemap: ${sitemapOrigin}/sitemap.xml\n`,
  );

  const manifest = JSON.parse(
    readFileSync(
      path.join(process.cwd(), ".next/prerender-manifest.json"),
      "utf-8",
    ),
  ) as { routes: Record<string, unknown> };
  expect(Object.keys(manifest.routes)).toContain("/robots.txt");
});
