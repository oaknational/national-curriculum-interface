import { expect, test, type Page } from "@playwright/test";

import { routes } from "../helpers/navigation";
import {
  ART_DESCRIPTOR_SLUG,
  ART_SLUG,
  ART_STRAND_SLUG,
  COMPUTING_SLUG,
  COMPUTING_STRAND_SLUG,
  HISTORY_SLUG,
  HISTORY_STRAND_SLUG,
  KS3_SLUG,
  MATHEMATICS_SLUG,
} from "../fixtures/mock-data";
import { navigateWithStatus } from "../helpers/navigateWithStatus";

const toAbsoluteUrlLabel = (url: string): string => {
  const baseUrl = process.env.BASE_URL;

  if (!baseUrl) {
    return url;
  }

  try {
    return new URL(url, baseUrl).toString();
  } catch {
    return url;
  }
};

type Budget = {
  ttfbMs: number;
  domContentLoadedMs: number;
  loadMs: number;
  totalRequests: number;
  totalTransferKb: number;
};

type RouteMetrics = {
  ttfbMs: number;
  domContentLoadedMs: number;
  loadMs: number;
  totalRequests: number;
  totalTransferKb: number;
};

const budget: Budget = {
  // Baseline defaults are starter regression guardrails for CI/local runs.
  // They are chosen from common web perf targets plus headroom for
  // Next.js dev/mock variability, then intended to be tuned from CI history.

  // Time to first byte: how quickly the server starts responding.
  // Baseline: 800ms aligns with a common "good" server-response target.
  ttfbMs: Number(process.env.PERF_BUDGET_TTFB_MS ?? 800),
  // DOMContentLoaded: when initial HTML is parsed and DOM is ready.
  // Baseline: 2500ms mirrors the common 2.5s "good" user-perceived load target.
  domContentLoadedMs: Number(process.env.PERF_BUDGET_DCL_MS ?? 2500),
  // Load event: when page and dependent resources finish loading.
  // Baseline: 4500ms allows extra headroom for non-critical assets after DCL.
  loadMs: Number(process.env.PERF_BUDGET_LOAD_MS ?? 4500),
  // Total network requests made while loading the page.
  // Baseline: 140 is a complexity guardrail for route-level request growth.
  totalRequests: Number(process.env.PERF_BUDGET_REQUESTS ?? 140),
  // Total transferred payload size across all requests, in KB.
  // Baseline: 1800KB is a payload-size cap to catch transfer regressions early.
  totalTransferKb: Number(process.env.PERF_BUDGET_TRANSFER_KB ?? 1800),
};

const performanceRoutes = [
  routes.home,
  routes.subjectDetail(MATHEMATICS_SLUG),
  routes.subjectDetail(COMPUTING_SLUG),
  routes.byKeystageRedirect(MATHEMATICS_SLUG),
  routes.byKeystage(MATHEMATICS_SLUG),
  routes.byKeystage(MATHEMATICS_SLUG, KS3_SLUG),
  routes.byStrandRedirect(COMPUTING_SLUG),
  routes.byStrand(COMPUTING_SLUG),
  routes.byStrand(COMPUTING_SLUG, COMPUTING_STRAND_SLUG),
  routes.byStrand(HISTORY_SLUG, HISTORY_STRAND_SLUG),
  routes.byKeystageDescriptor(ART_SLUG, KS3_SLUG, ART_DESCRIPTOR_SLUG),
  routes.byStrandDescriptor(ART_SLUG, ART_STRAND_SLUG, ART_DESCRIPTOR_SLUG),
];

async function measureRoute(page: Page, route: string): Promise<RouteMetrics> {
  await page.goto("about:blank");
  await page.goto(route, { waitUntil: "domcontentloaded" });
  await page.waitForLoadState("load");

  // Short settle to include late static resources in timing/resource totals.
  await page.waitForTimeout(300);

  const metrics = await page.evaluate(() => {
    const navigationEntry = performance.getEntriesByType("navigation")[0];
    if (!navigationEntry) {
      return null;
    }

    const nav = navigationEntry as PerformanceNavigationTiming;
    const resources = performance.getEntriesByType(
      "resource",
    ) as PerformanceResourceTiming[];

    const totalTransferBytes = resources.reduce((sum, resource) => {
      const transferSize = resource.transferSize ?? 0;
      const encodedBodySize = resource.encodedBodySize ?? 0;
      return sum + Math.max(transferSize, encodedBodySize);
    }, 0);

    return {
      ttfbMs: nav.responseStart,
      domContentLoadedMs: nav.domContentLoadedEventEnd,
      loadMs: nav.loadEventEnd,
      totalRequests: resources.length,
      totalTransferKb: Math.round(totalTransferBytes / 1024),
    };
  });

  expect(
    metrics,
    `No performance navigation entry recorded for route: ${route}`,
  ).not.toBeNull();
  return metrics as RouteMetrics;
}

test.describe("Performance budgets", () => {
  for (const route of performanceRoutes) {
    const urlLabel = toAbsoluteUrlLabel(route);
    test(`Performance: ${urlLabel} stays within budget`, async ({ page }) => {
      const { is404, isOk, status } = await navigateWithStatus(page, route);

      if (is404) {
        test.skip();
      }

      expect(isOk, `Route ${route} returned status ${status}`).toBe(true);

      // Debug: log full URL.
      console.log(`Testing performance: ${page.url()}`);

      const metrics = await measureRoute(page, route);
      expect(
        metrics.ttfbMs,
        `${route} TTFB budget exceeded`,
      ).toBeLessThanOrEqual(budget.ttfbMs);
      expect(
        metrics.domContentLoadedMs,
        `${route} DOMContentLoaded budget exceeded`,
      ).toBeLessThanOrEqual(budget.domContentLoadedMs);
      expect(
        metrics.loadMs,
        `${route} load budget exceeded`,
      ).toBeLessThanOrEqual(budget.loadMs);
      expect(
        metrics.totalRequests,
        `${route} request count budget exceeded`,
      ).toBeLessThanOrEqual(budget.totalRequests);
      expect(
        metrics.totalTransferKb,
        `${route} transfer-size budget exceeded`,
      ).toBeLessThanOrEqual(budget.totalTransferKb);
    });
  }
});
