import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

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

const strictTags = ["wcag2a", "wcag2aa"];
// extendedTags: strictTags + `"best-practice"` tag, split into its elements.
// "best-practice" is not a WCAG conformance level.
// Google Lighthouse includes it in its accessibility audits.
const extendedTags = [
  "wcag2a",
  "wcag2aa",
  // "best-practice",
  "accesskeys",
  "aria-allowed-attr",
  "aria-allowed-role",
  "aria-dialog-name",
  "aria-input-name",
  "aria-required-attr",
  "aria-required-children",
  "aria-required-parent",
  "aria-valid-attr-value",
  "frame-title",
  "landmark-one-main",
  "meta-refresh",
  "page-has-heading-one",
  "region",
  "select-name",
];
const selectedTags =
  process.env.A11Y_TAGS === "extended" ? extendedTags : strictTags;

const accessibilityRoutes = [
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
  "/terms-and-conditions",
  "/accessibility",
];

for (const route of accessibilityRoutes) {
  const urlLabel = toAbsoluteUrlLabel(route);
  test(`Accessibility: ${urlLabel}`, async ({ page }) => {
    const { is404, isOk, status } = await navigateWithStatus(page, route);

    if (is404) {
      test.skip();
    }

    expect(isOk, `Route ${route} returned status ${status}`).toBe(true);

    // Debug: log full URL.
    console.log(`Testing a11y: ${page.url()}`);

    // Wait for the page to be ready
    await expect(page.locator("body")).toBeVisible();
    // Ensure all dynamic content finishes loading
    await page.waitForLoadState("networkidle");

    const results = await new AxeBuilder({ page })
      .withTags(selectedTags)
      .analyze();

    expect(
      results.violations,
      results.violations
        .map(
          (v) =>
            `${v.id}: ${v.help}\n${v.nodes.map((n) => n.target.join(", ")).join("\n")}`,
        )
        .join("\n\n"),
    ).toHaveLength(0);
  });
}
