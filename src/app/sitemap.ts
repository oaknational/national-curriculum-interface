import type { MetadataRoute } from "next";

import { Category } from "@/config/constants";
import { getPublicBaseUrl } from "@/utils/public-base-url";
import {
  byKeyStageStaticParams,
  byStrandStaticParams,
  glossaryStaticParams,
  subjectStaticParams,
} from "@/utils/static-params";
import {
  buildByKeystageUrl,
  buildByStrandUrl,
  buildGlossaryUrl,
  buildSubjectOverviewUrl,
} from "@/utils/url";

// Generate from the same curriculum snapshot as the pages, on every build.
export const dynamic = "force-static";

/** Next writes `url` into `<loc>` verbatim, so entity-escape it here. */
function escapeXml(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/'/g, "&apos;");
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = getPublicBaseUrl();

  const [subjects, keyStages, strands, glossaries] = await Promise.all([
    subjectStaticParams(),
    byKeyStageStaticParams(),
    byStrandStaticParams(),
    glossaryStaticParams(),
  ]);

  // Subject roots redirect to the overview, so list their destination instead.
  const paths = [
    "/",
    "/accessibility",
    "/cookie-policy",
    "/privacy-policy",
    "/terms-and-conditions",
    ...subjects.flatMap(({ subjectSlug }) => [
      buildSubjectOverviewUrl(subjectSlug),
      buildSubjectOverviewUrl(subjectSlug, Category.BY_STRAND),
    ]),
    ...keyStages.map(({ subjectSlug, bySlugs }) =>
      buildByKeystageUrl(subjectSlug, bySlugs.join("/")),
    ),
    ...strands.map(({ subjectSlug, bySlugs }) =>
      buildByStrandUrl(subjectSlug, bySlugs.join("/")),
    ),
    ...glossaries.map(({ subjectSlug }) => buildGlossaryUrl(subjectSlug)),
  ];

  // Slugs are not percent-encoded beyond what a URL requires, so each entry is
  // the same URL the site links to and declares as canonical.
  return paths.map((path) => ({
    url: escapeXml(new URL(path, baseUrl).href),
  }));
}
