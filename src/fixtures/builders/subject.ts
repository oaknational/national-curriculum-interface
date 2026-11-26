import { Subject } from "@/schemas";
import { generateId, nameFromSlug } from "@/utils/fixture";

export function fixtureSubject(
  partialData: Pick<Subject, "slug"> & Partial<Subject>,
): Subject {
  return {
    _id: generateId(partialData.slug, "subject"),
    name: nameFromSlug(partialData.slug),
    ...partialData,
  };
}
