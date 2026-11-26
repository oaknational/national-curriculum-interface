import type { Metadata } from "next";
import { notFound } from "next/navigation";

import GlossaryPage from "@/components/templates/GlossaryPage";
import { glossaryPageCopy, pageMetadata, pageTitle } from "@/config/cms";
import { hasGlossaryPage } from "@/utils/glossary";
import { getSubjectContent } from "@/utils/store-helpers";
import { buildGlossaryUrl, decodeUrlComponents } from "@/utils/url";

export const dynamicParams = false;

export { glossaryStaticParams as generateStaticParams } from "@/utils/static-params";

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
        buildGlossaryUrl(subjectSlug),
        pageTitle(content.subsubject.name, "Glossary"),
      )
    : {};
}

export default async function SubjectGlossaryPage({
  params,
}: {
  params: Params;
}) {
  const { subjectSlug } = decodeUrlComponents(await params);
  const content = await getSubjectContent(subjectSlug);
  const copy = glossaryPageCopy(subjectSlug);

  if (!content || !copy || !hasGlossaryPage(subjectSlug, content.glossary)) {
    notFound();
  }

  return (
    <GlossaryPage
      subjectSlug={subjectSlug}
      subjectName={content.subsubject.name}
      glossary={content.glossary}
      copy={copy}
    />
  );
}
