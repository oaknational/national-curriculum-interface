import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

import { test, expect } from "@playwright/test";

import { routes } from "../helpers/navigation";
import {
  ART_DESCRIPTOR_SLUG,
  ART_SLUG,
  KS3_SLUG,
  MATHEMATICS_SLUG,
} from "../fixtures/mock-data";

import {
  byKeyStageStaticParams,
  byStrandStaticParams,
  subjectStaticParams,
} from "@/utils/static-params";

function prerenderedRoutes(): Set<string> {
  const manifest = JSON.parse(
    readFileSync(
      path.join(process.cwd(), ".next/prerender-manifest.json"),
      "utf-8",
    ),
  ) as { routes: Record<string, unknown> };
  return new Set(Object.keys(manifest.routes));
}

test.describe("static generation", () => {
  test("prerenders every subject overview page", async () => {
    const prerendered = prerenderedRoutes();

    for (const { subjectSlug } of await subjectStaticParams()) {
      expect(prerendered).toContain(routes.byKeystage(subjectSlug));
      expect(prerendered).toContain(routes.byStrand(subjectSlug));
    }
  });

  test("prerenders every by-keystage view page", async () => {
    const prerendered = prerenderedRoutes();
    const params = await byKeyStageStaticParams();

    expect(params.length).toBeGreaterThan(0);
    for (const { subjectSlug, bySlugs } of params) {
      expect(prerendered).toContain(
        routes.byKeystage(subjectSlug, bySlugs[0] as string),
      );
    }
  });

  test("prerenders every by-strand view page", async () => {
    const prerendered = prerenderedRoutes();
    const params = await byStrandStaticParams();

    expect(params.length).toBeGreaterThan(0);
    for (const { subjectSlug, bySlugs } of params) {
      expect(prerendered).toContain(
        routes.byStrand(subjectSlug, bySlugs[0] as string),
      );
    }
  });

  test("does not prerender the descriptor deep links", async () => {
    const prerendered = prerenderedRoutes();

    // On demand by design — see "Static generation" in docs/architecture.md.
    for (const route of prerendered) {
      expect(route).not.toContain("/content-descriptor/");
      expect(route).not.toContain("/sub-content-descriptor/");
    }
  });

  test("still 404s for slugs that were never generated", async ({
    request,
  }) => {
    expect((await request.get("/subjects/not-a-subject")).status()).toBe(404);
    expect(
      (await request.get(routes.byKeystage("not-a-subject"))).status(),
    ).toBe(404);
    expect(
      (await request.get(routes.byKeystage(MATHEMATICS_SLUG, "ks99"))).status(),
    ).toBe(404);
    expect(
      (await request.get(routes.byStrand(ART_SLUG, "not-a-strand"))).status(),
    ).toBe(404);
  });

  test("redirects the three landing routes without rendering a page", async ({
    request,
  }) => {
    for (const [from, to] of [
      [`/subjects/${ART_SLUG}`, routes.byKeystage(ART_SLUG)],
      [routes.byKeystageRedirect(ART_SLUG), routes.byKeystage(ART_SLUG)],
      [routes.byStrandRedirect(ART_SLUG), routes.byStrand(ART_SLUG)],
    ]) {
      const response = await request.get(from as string, {
        maxRedirects: 0,
      });
      expect(response.status()).toBe(307);
      expect(response.headers()["location"]).toContain(to as string);
    }
  });

  test("serves the descriptor deep link, un-prerendered, as a 200", async ({
    request,
  }) => {
    const response = await request.get(
      routes.byKeystageDescriptor(ART_SLUG, KS3_SLUG, ART_DESCRIPTOR_SLUG),
    );
    expect(response.status()).toBe(200);
  });

  test("keeps mathjax-full out of the client bundle", async () => {
    const chunksDir = path.join(process.cwd(), ".next/static/chunks");
    const chunks = readdirSync(chunksDir, { recursive: true })
      .map(String)
      .filter((name) => name.endsWith(".js"));

    expect(chunks.length).toBeGreaterThan(0);

    const offenders = chunks.filter((name) => {
      const source = readFileSync(path.join(chunksDir, name), "utf-8");
      return (
        source.includes("SerializedMmlVisitor") ||
        source.includes("liteAdaptor") ||
        source.includes("mathjax-full")
      );
    });

    expect(offenders).toEqual([]);
  });
});
