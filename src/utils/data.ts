import { yearOrKeyStageSlugToText } from "./format";
import { phaseFromSlug } from "./phase";
import {
  expandKeyStage,
  keyStagesIncluding,
  sortKeyStages,
  sortYears,
} from "./sorting";

import {
  ContentDescriptor,
  Strand,
  Subject,
  SubContentDescriptor,
  SubStrand,
  SubSubject,
} from "@/schemas";

/**
 * Filters a plain value by {key: value} or {key: [lots, of, values]}
 */
export function paramFilter(queryParams?: Record<string, string | string[]>) {
  return (item: Record<string, unknown>) => {
    if (queryParams) {
      const out = Object.entries(queryParams).every(([key, origvalue]) => {
        const valueList = Array.isArray(origvalue) ? origvalue : [origvalue];

        const foundIndex = valueList.findIndex((value) => {
          const inputItem = item[key as keyof typeof item];
          if (Array.isArray(inputItem)) {
            return inputItem.includes(value);
          }

          return inputItem === value;
        });
        return foundIndex > -1;
      });
      return out;
    }
    return true;
  };
}

export function parseQueryQueryString(
  queryParamsRaw?: Record<string, undefined | string | string[]>,
) {
  const out: Record<string, string[]> = {};
  if (queryParamsRaw) {
    for (const [key, value] of Object.entries(queryParamsRaw)) {
      if (Array.isArray(value)) {
        out[key] = value;
      } else if (typeof value === "string") {
        out[key] = value.split(",");
      }
    }
  }
  return out;
}

export function isRsheSubject(subjectSlug: string) {
  return [
    "relationships,-sex-and-health-education",
    "relationships-sex-and-health-education",
  ].includes(subjectSlug);
}

/**
 * A sub-strand with its own and its parent strand's `deliverySubjectIds`
 * resolved to sub-subject slugs, so the UI never has to compare ids.
 */
export type SubStrandWithDeliverySubjects = SubStrand & {
  deliverySubjectSlugs: string[];
  strandDeliverySubjectSlugs: string[];
};

export const SCIENCE_DISCIPLINE_SLUGS = ["biology", "chemistry", "physics"];

/**
 * Sub-strands delivered by the given sub-subject. A sub-strand with no delivery
 * list is kept.
 */
export function filterSubStrandsByDeliverySubject<T extends SubStrand>(
  subStrands: T[],
  subSubjectId: string,
): T[] {
  return subStrands.filter((subStrand) => {
    const delivery = subStrand.deliverySubjectIds ?? [];
    return delivery.length === 0 || delivery.includes(subSubjectId);
  });
}

export function yearsFromContentDescriptors(
  contentDescriptors: ContentDescriptor[],
) {
  const years = new Set<string>();
  for (const contentDescriptor of contentDescriptors) {
    if (contentDescriptor.yeargroup) {
      years.add(contentDescriptor.yeargroup);
    }
  }
  return sortYears(Array.from(years));
}

export function keyStagesFromContentDescriptors(
  contentDescriptors: ContentDescriptor[],
) {
  const keyStages = new Set<string>();
  for (const contentDescriptor of contentDescriptors) {
    if (contentDescriptor.keystage && !contentDescriptor.yeargroup) {
      keyStages.add(contentDescriptor.keystage);
    }
  }
  return sortKeyStages(Array.from(keyStages));
}

/**
 * The key stages a sub-subject has views for. Unlike
 * `keyStagesFromContentDescriptors`, a cross-phase key stage counts towards
 * each key stage it spans rather than being one of its own.
 */
export function keyStageViewsFromContentDescriptors(
  contentDescriptors: ContentDescriptor[],
) {
  const keyStages =
    keyStagesFromContentDescriptors(contentDescriptors).flatMap(expandKeyStage);
  return sortKeyStages([...new Set(keyStages)]);
}

export function keyStageTabLabel(
  years: string[],
  keyStages: string[],
  groupedByPhase = false,
): string {
  if (groupedByPhase) return "Phase";
  const hasYears = years.length > 0;
  const hasKeyStages = keyStages.length > 0;
  if (hasYears && hasKeyStages) return "Key stage & year group";
  if (hasYears) return "Year group";
  return "Key stage";
}

export function getYearOrKeyStageFilter(
  input: string,
):
  | { keystage: string | string[]; yeargroup: undefined }
  | { yeargroup: string } {
  const phase = phaseFromSlug(input);
  if (phase) {
    return { keystage: phase.keystage, yeargroup: undefined };
  }
  if (input.startsWith("ks")) {
    // A key stage's view also holds the cross-phase content taught in it.
    return { keystage: keyStagesIncluding(input), yeargroup: undefined };
  }
  return { yeargroup: input };
}

type KeyStageSlug = "ks1" | "ks2" | "ks3" | "ks4";

function getKeyStageForYear(yearSlug: string) {
  const KEYSTAGE_1_AND_2_YEARS = {
    ks1: ["year1", "year2"],
    ks2: ["year3", "year4", "year3&4", "year5", "year6", "year5&6"],
  };

  const entry = Object.entries(KEYSTAGE_1_AND_2_YEARS).find(([, years]) =>
    years.includes(yearSlug),
  );
  return (entry?.[0] as KeyStageSlug) ?? undefined;
}

export function getYearOrKeyStageDescription(
  keyStageSlug: string,
  subsubject: SubSubject,
) {
  const keyStage = keyStageSlug.startsWith("year")
    ? getKeyStageForYear(keyStageSlug)
    : keyStageSlug;

  return subsubject[`${keyStage}_description` as `${KeyStageSlug}_description`];
}

export function getYearOrKeyStageDescriptionTitle(
  subjectSlug: string,
  keyStageOrYearSlug: string,
) {
  return subjectSlug === "english"
    ? "Key stage overview"
    : yearOrKeyStageSlugToText(keyStageOrYearSlug);
}

export function filterByKeyStageOrYear(
  items: ContentDescriptor[],
  target: string,
) {
  return items.filter((item) => {
    if (target.startsWith("ks")) {
      return item.keystage === target && item.yeargroup === undefined;
    }
    return item.yeargroup === target;
  });
}

export function filterSubContentDescriptorsByContentDescriptors(
  subContentDescriptors: SubContentDescriptor[],
  contentDescriptors: ContentDescriptor[],
) {
  const cdIds = contentDescriptors.map((cd) => cd._id);
  return subContentDescriptors.filter((scd) => {
    return scd._contentDescriptorId && cdIds.includes(scd._contentDescriptorId);
  });
}

export type DescriptorNode = {
  contentDescriptor: ContentDescriptor;
  subContentDescriptors: SubContentDescriptor[];
};

export type DescriptorTree = DescriptorNode[];

export function groupDescriptors(
  subStrand: SubStrand,
  contentDescriptors: ContentDescriptor[],
  subContentDescriptors: SubContentDescriptor[],
): DescriptorTree {
  return contentDescriptors
    .filter((descriptor) => descriptor._subStrandId === subStrand._id)
    .map((contentDescriptor) => ({
      contentDescriptor,
      subContentDescriptors: filterSubContentDescriptorsByContentDescriptors(
        subContentDescriptors,
        [contentDescriptor],
      ),
    }));
}

export function filterSubStrandsByContentDescriptors<T extends SubStrand>(
  subStrands: T[],
  contentDescriptors: ContentDescriptor[],
): T[] {
  const cdSubStrandIds = contentDescriptors.map((cd) => cd._subStrandId);
  return subStrands.filter((subStrand) => {
    return cdSubStrandIds.includes(subStrand._id);
  });
}

export function filterContentDescriptorsBySubStrandSlug(
  contentDescriptors: ContentDescriptor[],
  subStrands: SubStrand[],
  subStrandSlug?: string | null,
) {
  if (!subStrandSlug) return contentDescriptors;

  const selectedSubStrand = subStrands.find(
    (subStrand) => subStrand.slug === subStrandSlug,
  );

  if (!selectedSubStrand) return contentDescriptors;

  return contentDescriptors.filter(
    (contentDescriptor) =>
      contentDescriptor._subStrandId === selectedSubStrand._id,
  );
}

export type PreparedSubject = {
  subject: Subject;
  parent: SubSubject;
  children: SubSubject[];
};

export function prepareSubjectSelectorData(
  subjects: Subject[],
  subsubjects: SubSubject[],
): {
  nonScienceSubjects: PreparedSubject[];
  sciencesSubject: Subject | undefined;
  sciencesSubsubjects: SubSubject[];
} {
  const SCIENCES_SLUG = "the-sciences";
  const subsubjectsBySubjectId = groupSubSubjectsBySubjectId(subsubjects);

  const nonScienceSubjects = subjects
    .filter((subject) => subject.slug !== SCIENCES_SLUG)
    .sort((a, b) => a.name.localeCompare(b.name))
    .flatMap((subject) => {
      const subs = subsubjectsBySubjectId.get(subject._id) ?? [];
      const parent =
        subs.find((subsubject) => subsubject.slug === subject.slug) ?? subs[0];

      if (!parent) return [];

      const children = subs
        .filter((subsubject) => subsubject !== parent)
        .sort((a, b) => a.name.localeCompare(b.name));
      return [{ subject, parent, children }];
    });

  const sciencesSubject = subjects.find((s) => s.slug === SCIENCES_SLUG);
  const sciencesSubsubjects = sciencesSubject
    ? (subsubjectsBySubjectId.get(sciencesSubject._id) ?? []).sort((a, b) =>
        a.name.localeCompare(b.name),
      )
    : [];

  return { nonScienceSubjects, sciencesSubject, sciencesSubsubjects };
}

export function buildStrandMenus(
  strandsWithDescriptors: Strand[],
  subStrands: SubStrand[],
  contentdescriptors: ContentDescriptor[],
) {
  const subStrandsWithDescriptors = subStrands.filter(
    (subStrand) =>
      !subStrand.duplicatesStrand &&
      contentdescriptors.some((cd) => cd._subStrandId === subStrand._id),
  );

  return strandsWithDescriptors.map((strand) => ({
    title: {
      id: strand.slug,
      text: strand.name,
      href: `#${strand.slug}`,
    },
    menuItems: subStrandsWithDescriptors
      .filter((subStrand) => subStrand._strandId === strand._id)
      .map((subStrand) => ({
        id: `${strand.slug}-${subStrand.slug}`,
        text: subStrand.name,
        href: `#${strand.slug}-${subStrand.slug}`,
      })),
  }));
}

export function groupSubSubjectsBySubjectId(
  subsubjects: SubSubject[],
): Map<string, SubSubject[]> {
  const map = new Map<string, SubSubject[]>();
  for (const ss of subsubjects) {
    if (!ss._subjectId) continue;
    const group = map.get(ss._subjectId) ?? [];
    group.push(ss);
    map.set(ss._subjectId, group);
  }
  return map;
}
