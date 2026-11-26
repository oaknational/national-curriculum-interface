import { OVERVIEW_SECTION_TITLES } from "./overviewSectionTitles";

import type { SubSubject } from "@/schemas/SubSubject";
import type { Strand } from "@/schemas/Strand";

export type OverviewSectionsInput = Pick<
  SubSubject,
  "slug" | "rationale" | "aims" | "tools_and_datasets" | "subject_practices"
>;

function isMaths(slug: OverviewSectionsInput["slug"]) {
  return slug === "mathematics" || slug === "maths";
}

function hasSubjectPractices(
  subjectPractices: OverviewSectionsInput["subject_practices"],
) {
  return (
    !!subjectPractices &&
    (subjectPractices.practices.length > 0 || !!subjectPractices.intro)
  );
}

export function isRationaleVisible(input: OverviewSectionsInput) {
  return !!input.rationale;
}

export function isAimsVisible(input: OverviewSectionsInput) {
  return !!input.aims && input.aims.length > 0;
}

export function isStrandsVisible(strands: Pick<Strand, "_id">[]) {
  return strands.length > 0;
}

export function isGlossaryVisible(
  glossaryHref: string | undefined,
): glossaryHref is string {
  return !!glossaryHref;
}

export function isToolsAndDatasetsVisible(input: OverviewSectionsInput) {
  return isMaths(input.slug) && !!input.tools_and_datasets;
}

export function isSubjectPracticesVisible(input: OverviewSectionsInput) {
  return hasSubjectPractices(input.subject_practices);
}

// Used when a sub-subject's practices have been authored without a title.
export function getPracticesTitle(input: OverviewSectionsInput) {
  return (
    input.subject_practices?.title || OVERVIEW_SECTION_TITLES.SUBJECT_PRACTICES
  );
}
