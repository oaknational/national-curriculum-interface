import type { Metadata } from "next";
import { notFound } from "next/navigation";

import Overview from "@/components/organisms/Overview";
import { Category } from "@/config/constants";
import { pageMetadata, pageTitle } from "@/config/cms";
import {
  getStrandsWithDescriptors,
  getSubjectContent,
} from "@/utils/store-helpers";
import { getGlossaryPageUrl } from "@/utils/glossary";
import { buildSubjectOverviewUrl, decodeUrlComponents } from "@/utils/url";

export const dynamicParams = false;

export { subjectStaticParams as generateStaticParams } from "@/utils/static-params";

type Params = Promise<{ subjectSlug: string }>;

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { subjectSlug } = decodeUrlComponents(await params);
  const content = await getSubjectContent(subjectSlug);
  return content
    ? pageMetadata(
        buildSubjectOverviewUrl(subjectSlug, Category.BY_KEY_STAGE),
        pageTitle(content.subsubject.name, "Overview"),
      )
    : {};
}

export default async function OverviewPage({ params }: { params: Params }) {
  const { subjectSlug } = decodeUrlComponents(await params);
  const content = await getSubjectContent(subjectSlug);

  if (!content) {
    notFound();
  }

  const strands = getStrandsWithDescriptors(content);

  return (
    <Overview
      {...content.subsubject}
      strands={strands}
      glossaryHref={getGlossaryPageUrl(subjectSlug, content.glossary)}
    />
  );
}
