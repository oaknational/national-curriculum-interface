import { ReactNode } from "react";
import { notFound } from "next/navigation";

import SubjectLayout from "@/components/templates/SubjectLayout";
import { getSubjectContent } from "@/utils/store-helpers";
import { subjectTabsByCategory } from "@/utils/subject-tabs";
import { decodeUrlComponents } from "@/utils/url";

/** The subject header, breadcrumbs and view tabs around the overview and views. */
export default async function SubjectViewsLayout({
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

  const tabsByCategory = await subjectTabsByCategory(subjectSlug);

  return (
    <SubjectLayout
      subSubject={content.subsubject}
      tabsByCategory={tabsByCategory}
    >
      {children}
    </SubjectLayout>
  );
}
