import { ReactNode } from "react";
import { notFound } from "next/navigation";

import GlossaryModal from "@/components/molecules/GlossaryModal";
import { GlossaryProvider } from "@/context/Glossary";
import { MathHtmlProvider } from "@/context/MathHtml";
import { getGlossaryPageUrl } from "@/utils/glossary";
import { getSubjectContent } from "@/utils/store-helpers";
import { getSubjectMathHtml } from "@/utils/subject-math";
import { decodeUrlComponents } from "@/utils/url";

export default async function Subject({
  params,
  children,
}: {
  params: Promise<{ subjectSlug: string }>;
  children: ReactNode;
}) {
  const { subjectSlug } = decodeUrlComponents(await params);
  const content = await getSubjectContent(subjectSlug);

  if (!content) {
    notFound();
  }

  const { subsubject, glossary } = content;
  const mathHtml = await getSubjectMathHtml(subjectSlug);

  return (
    <MathHtmlProvider value={mathHtml}>
      <GlossaryProvider
        glossary={glossary}
        subjectName={subsubject.name}
        fullGlossaryHref={getGlossaryPageUrl(subjectSlug, glossary)}
      >
        {children}
        <GlossaryModal />
      </GlossaryProvider>
    </MathHtmlProvider>
  );
}
