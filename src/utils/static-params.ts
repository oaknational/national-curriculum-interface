import { hasGlossaryPage } from "./glossary";
import { getSubjectContent } from "./store-helpers";
import { keyStageViewTabs, strandViewTabs } from "./subject-tabs";

import { getMany } from "@/backend";

/**
 * View slugs are derived from `subject-tabs.ts`, the same module the tab bar
 * builds its links from, so a rendered tab is always a prerendered URL. Adding
 * a view means adding it there — never here.
 */

export async function subjectSlugs(): Promise<string[]> {
  const subsubjects = await getMany("subsubject");
  return subsubjects.map((subsubject) => subsubject.slug);
}

export async function keyStageViewSlugs(
  subjectSlug: string,
): Promise<string[]> {
  return (await keyStageViewTabs(subjectSlug)).map((tab) => tab.slug);
}

export async function strandViewSlugs(subjectSlug: string): Promise<string[]> {
  return (await strandViewTabs(subjectSlug)).map((tab) => tab.slug);
}

async function forEachSubject<T>(
  build: (subjectSlug: string) => Promise<T[]>,
): Promise<T[]> {
  const slugs = await subjectSlugs();
  const results = await Promise.all(slugs.map(build));
  return results.flat();
}

export async function subjectStaticParams() {
  return (await subjectSlugs()).map((subjectSlug) => ({ subjectSlug }));
}

export async function byKeyStageStaticParams() {
  return forEachSubject(async (subjectSlug) =>
    (await keyStageViewSlugs(subjectSlug)).map((viewSlug) => ({
      subjectSlug,
      bySlugs: [viewSlug],
    })),
  );
}

/** Only sub-subjects with a full glossary page; every other one 404s. */
export async function glossaryStaticParams() {
  return forEachSubject(async (subjectSlug) => {
    const content = await getSubjectContent(subjectSlug);
    return content && hasGlossaryPage(subjectSlug, content.glossary)
      ? [{ subjectSlug }]
      : [];
  });
}

export async function byStrandStaticParams() {
  return forEachSubject(async (subjectSlug) =>
    (await strandViewSlugs(subjectSlug)).map((viewSlug) => ({
      subjectSlug,
      bySlugs: [viewSlug],
    })),
  );
}
