import { SubSubject } from "@/schemas";
import { generateId, getIdForSlug, nameFromSlug } from "@/utils/fixture";

export function fixtureSubSubject(
  partialData: Pick<SubSubject, "slug"> & Partial<SubSubject>,
  refs: { subjectSlug: string },
): SubSubject {
  return {
    _id: generateId(partialData.slug, "sub-subject"),
    _subjectId: getIdForSlug(refs.subjectSlug, "subject"),
    name: nameFromSlug(partialData.slug),
    rationale: "",
    aims: [],
    tools_and_datasets: "",
    ks1_description: "",
    ks2_description: "",
    ks3_description: "",
    ks4_description: "",
    ...partialData,
  };
}
