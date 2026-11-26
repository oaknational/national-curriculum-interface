import type { Subject, SubSubject } from "@/schemas";

/** Sub-subject slug → parent subject slug. */
export type SubjectMap = ReadonlyMap<string, string>;

let parentSubjects: SubjectMap = new Map();

export function buildSubjectMap(
  subjects: readonly Subject[],
  subsubjects: readonly SubSubject[],
): SubjectMap {
  const slugById = new Map(subjects.map((s) => [s._id, s.slug]));
  const map = new Map<string, string>();
  for (const { slug, _subjectId } of subsubjects) {
    const parent = _subjectId && slugById.get(_subjectId);
    if (parent) map.set(slug, parent);
  }
  return map;
}

export function setSubjectMap(map: SubjectMap) {
  parentSubjects = map;
}

/**
 * The parent subject's slug, or undefined when it isn't known (no parent, or
 * the map has not been set yet). Callers leave the property out rather than
 * report the sub-subject's slug in its place.
 */
export function parentSubjectOf(subSubjectSlug: string): string | undefined {
  return parentSubjects.get(subSubjectSlug);
}
