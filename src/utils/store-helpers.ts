import { cache } from "react";

import {
  filterSubStrandsByDeliverySubject,
  getYearOrKeyStageFilter,
  keyStageViewsFromContentDescriptors,
  paramFilter,
  parseQueryQueryString,
  yearsFromContentDescriptors,
  type SubStrandWithDeliverySubjects,
} from "./data";
import {
  isInYearOrKeyStageView,
  spreadKeyStagesAcrossYears,
  spreadsKeyStageAcrossYears,
} from "./key-stage-years";
import { sortItemsByReferenceOrder } from "./sorting";
import { subStrandWithComposedStatement } from "./statement";

import { getMany, getOne } from "@/backend";
import {
  ContentDescriptor,
  Strand,
  SubContentDescriptor,
  SubStrand,
  SubSubject,
} from "@/schemas";

export const getCurriculumNavigationData = cache(async () => {
  const [subjects, subsubjects] = await Promise.all([
    getMany("subject"),
    getMany("subsubject"),
  ]);

  return { subjects, subsubjects };
});

/**
 * Strands delivered by a sub-subject, including strands shared with others.
 * In export order.
 */
function getStrandsForSubSubject(subSubjectId: string) {
  return getMany("strand", { deliverySubjectIds: subSubjectId });
}

/** A sub-subject's glossary terms, A–Z. */
async function getGlossaryForSubSubject(subSubjectId: string) {
  const glossary = await getMany("glossary", { subjectId: subSubjectId });
  return glossary.toSorted((a, b) => a.name.localeCompare(b.name));
}

type RefArray = { _ref: string }[];
type ChildRefKey = "contentdescriptors" | "subcontentdescriptors";
type ParentWithChildRefs = (Strand | SubStrand | ContentDescriptor) &
  Partial<Record<ChildRefKey, RefArray>>;

/**
 * The sub-subject, its strands, the sub-strands it delivers, every content
 * descriptor under them and its glossary. The strand and year/key stage views
 * are slices of this, so they filter it in memory rather than re-querying each
 * level.
 *
 * Results are shared by every caller in the request: never mutate them.
 */
export const getSubjectContent = cache(async (subjectSlug: string) => {
  const subsubject = await getOne("subsubject", subjectSlug);
  if (!subsubject) return null;
  const [strands, glossary] = await Promise.all([
    getStrandsForSubSubject(subsubject._id),
    getGlossaryForSubSubject(subsubject._id),
  ]);
  const subStrands = filterSubStrandsByDeliverySubject(
    await getMany("substrand", { _strandId: strands.map((s) => s._id) }),
    subsubject._id,
  );
  const contentdescriptors = await getMany("contentdescriptor", {
    _subStrandId: subStrands.map((s) => s._id),
  });
  return { subsubject, strands, subStrands, contentdescriptors, glossary };
});

/**
 * `getSubjectContent` plus the sub-content descriptors and lookups the
 * detailed views need. React `cache` only dedupes inside a server render, so
 * route handlers (the markdown pages) load this once and pass it to the
 * `select*` functions themselves.
 */
export const getSubjectTree = cache(async (subjectSlug: string) => {
  const content = await getSubjectContent(subjectSlug);
  if (!content) return null;
  const [subcontentdescriptors, { subsubjects }] = await Promise.all([
    getMany("subcontentdescriptor", {
      _contentDescriptorId: content.contentdescriptors.map((cd) => cd._id),
    }),
    getCurriculumNavigationData(),
  ]);
  return {
    ...content,
    subcontentdescriptors,
    subSubjectSlugsById: new Map(subsubjects.map((s) => [s._id, s.slug])),
  };
});

export type SubjectTree = NonNullable<
  Awaited<ReturnType<typeof getSubjectTree>>
>;

export const getChildrenReferencesFromParents = (
  parents: ParentWithChildRefs[],
  children: ChildRefKey,
): RefArray => parents.flatMap((parent) => parent[children] ?? []);

/**
 * Resolve a sub-strand's `deliverySubjectIds`, and its parent strand's, to
 * sub-subject slugs. Unresolvable ids are dropped.
 */
function enrichSubStrandsWithDeliverySubjects(
  subStrands: SubStrand[],
  strands: Strand[],
  slugsById: Map<string, string>,
): SubStrandWithDeliverySubjects[] {
  const toSlugs = (ids: string[]) =>
    ids.flatMap((id) => {
      const slug = slugsById.get(id);
      return slug ? [slug] : [];
    });
  const strandSlugsById = new Map(
    strands.map((strand) => [strand._id, toSlugs(strand.deliverySubjectIds)]),
  );

  return subStrands.map((subStrand) => ({
    ...subStrand,
    deliverySubjectSlugs: toSlugs(subStrand.deliverySubjectIds ?? []),
    strandDeliverySubjectSlugs: subStrand._strandId
      ? (strandSlugsById.get(subStrand._strandId) ?? [])
      : [],
  }));
}

function filterYearOrKeyStage(
  subsubjectSlug: string,
  contentdescriptors: ContentDescriptor[],
  yearOrKeyStage: string,
) {
  if (spreadsKeyStageAcrossYears(subsubjectSlug)) {
    return contentdescriptors.filter((cd) =>
      isInYearOrKeyStageView(cd, yearOrKeyStage),
    );
  }
  return contentdescriptors.filter(
    paramFilter(parseQueryQueryString(getYearOrKeyStageFilter(yearOrKeyStage))),
  );
}

/**
 * Order a slice of the tree's descriptors by their parents' references, and
 * drop sub-strands left without descriptors.
 */
function buildDescriptorSlice(
  tree: SubjectTree,
  subStrands: SubStrand[],
  contentdescriptors: ContentDescriptor[],
) {
  const orderedContentDescriptors = sortItemsByReferenceOrder(
    contentdescriptors,
    getChildrenReferencesFromParents(subStrands, "contentdescriptors"),
  );

  const contentDescriptorIds = new Set(contentdescriptors.map((cd) => cd._id));
  const orderedSubContentDescriptors = sortItemsByReferenceOrder(
    tree.subcontentdescriptors.filter((scd) =>
      contentDescriptorIds.has(scd._contentDescriptorId),
    ),
    getChildrenReferencesFromParents(
      orderedContentDescriptors,
      "subcontentdescriptors",
    ),
  );

  const contentdescriptorSubStrandIds = new Set(
    orderedContentDescriptors.map((cd) => cd._subStrandId),
  );
  const filteredSubStrands = subStrands.filter((subStrand) =>
    contentdescriptorSubStrandIds.has(subStrand._id),
  );

  return {
    filteredSubStrands,
    contentdescriptors: orderedContentDescriptors,
    subcontentdescriptors: orderedSubContentDescriptors,
  };
}

export function selectStrandContent(tree: SubjectTree, strandSlug: string) {
  const strand = tree.strands.find((s) => s.slug === strandSlug);

  if (!strand) {
    return;
  }

  // In export order
  const orderedSubStrands = tree.subStrands.filter(
    (subStrand) => subStrand._strandId === strand._id,
  );
  const subStrandIds = new Set(orderedSubStrands.map((s) => s._id));
  const slice = buildDescriptorSlice(
    tree,
    orderedSubStrands,
    tree.contentdescriptors.filter(
      (cd) =>
        cd._subStrandId !== undefined && subStrandIds.has(cd._subStrandId),
    ),
  );

  return {
    subSubject: tree.subsubject,
    strand,
    subStrands: enrichSubStrandsWithDeliverySubjects(
      slice.filteredSubStrands,
      [strand],
      tree.subSubjectSlugsById,
    ),
    contentdescriptors: slice.contentdescriptors,
    subcontentdescriptors: slice.subcontentdescriptors,
  };
}

export const allContentByStrand = cache(
  async (subSubjectSlug: string, strandSlug: string) => {
    const tree = await getSubjectTree(subSubjectSlug);
    return tree ? selectStrandContent(tree, strandSlug) : undefined;
  },
);

export type YearAndKeyStageContent = {
  subSubject: SubSubject;
  strands: Strand[];
  subStrands: SubStrandWithDeliverySubjects[];
  contentdescriptors: ContentDescriptor[];
  subcontentdescriptors: SubContentDescriptor[];
};

export function selectYearOrKeyStageContent(
  tree: SubjectTree,
  yearOrKeyStage: string,
): YearAndKeyStageContent | undefined {
  if (tree.strands.length < 1) {
    return;
  }

  const slice = buildDescriptorSlice(
    tree,
    tree.subStrands,
    filterYearOrKeyStage(
      tree.subsubject.slug,
      tree.contentdescriptors,
      yearOrKeyStage,
    ),
  );

  const filteredStrandIds = new Set(
    slice.filteredSubStrands.map((subStrand) => subStrand._strandId),
  );
  const filteredStrands = tree.strands.filter((strand) =>
    filteredStrandIds.has(strand._id),
  );

  if (filteredStrands.length === 0) {
    return;
  }

  return {
    subSubject: tree.subsubject,
    strands: filteredStrands,
    subStrands: enrichSubStrandsWithDeliverySubjects(
      slice.filteredSubStrands,
      filteredStrands,
      tree.subSubjectSlugsById,
    ).map((subStrand) =>
      subStrandWithComposedStatement(
        subStrand,
        slice.contentdescriptors.filter(
          (cd) => cd._subStrandId === subStrand._id,
        ),
      ),
    ),
    contentdescriptors: slice.contentdescriptors,
    subcontentdescriptors: slice.subcontentdescriptors,
  };
}

export const allContentByYearAndKeyStage = cache(
  async (
    subSubjectSlug: string,
    yearOrKeyStage: string,
  ): Promise<YearAndKeyStageContent | undefined> => {
    const tree = await getSubjectTree(subSubjectSlug);
    return tree ? selectYearOrKeyStageContent(tree, yearOrKeyStage) : undefined;
  },
);

export function getStrandsWithDescriptors({
  strands,
  subStrands,
  contentdescriptors,
}: {
  strands: Strand[];
  subStrands: SubStrand[];
  contentdescriptors: ContentDescriptor[];
}) {
  return strands.filter((strand) => {
    const matchedSubstrands = subStrands.filter(
      (subStrand) => subStrand._strandId === strand._id,
    );
    const foundMatch = !!matchedSubstrands.find((subStrand) => {
      return contentdescriptors.find(
        (contentdescriptor) => contentdescriptor._subStrandId === subStrand._id,
      );
    });
    return foundMatch;
  });
}

/**
 * The by-keystage side nav: every sub-strand the sub-subject delivers, with
 * the year/key stage's descriptors (unlike `allContentByYearAndKeyStage`, the
 * sub-strands are not narrowed to those with descriptors).
 */
export async function getYearOrKeyStageNavigation(
  subSubjectSlug: string,
  yearOrKeyStage: string,
) {
  const content = await getSubjectContent(subSubjectSlug);
  if (!content) return;

  const { subsubject, strands, subStrands } = content;
  const contentdescriptors = filterYearOrKeyStage(
    subsubject.slug,
    content.contentdescriptors,
    yearOrKeyStage,
  );
  const strandsWithDescriptors = getStrandsWithDescriptors({
    strands,
    subStrands,
    contentdescriptors,
  });

  return { subsubject, strandsWithDescriptors, subStrands, contentdescriptors };
}

/**
 * The years and key stages a sub-subject's key stage / year group views are
 * for: the tabs come from this.
 */
export function selectKeystageAndYears({
  subsubject,
  contentdescriptors,
}: {
  subsubject: SubSubject;
  contentdescriptors: ContentDescriptor[];
}) {
  const yearsAndKeyStages = {
    years: yearsFromContentDescriptors(contentdescriptors),
    keyStages: keyStageViewsFromContentDescriptors(contentdescriptors),
  };
  return spreadsKeyStageAcrossYears(subsubject.slug)
    ? spreadKeyStagesAcrossYears(yearsAndKeyStages)
    : yearsAndKeyStages;
}
