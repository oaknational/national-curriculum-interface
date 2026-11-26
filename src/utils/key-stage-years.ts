import { SCIENCE_DISCIPLINE_SLUGS } from "./data";
import { sortKeyStages, sortYears } from "./sorting";

import type { ContentDescriptor } from "@/schemas";

/**
 * The years each primary key stage spans.
 */
export const KEY_STAGE_YEARS = {
  ks1: ["year1", "year2"],
  ks2: ["year3", "year4", "year5", "year6"],
} satisfies Record<string, string[]>;

export type PrimaryKeyStage = keyof typeof KEY_STAGE_YEARS;

function isPrimaryKeyStage(keyStage: string): keyStage is PrimaryKeyStage {
  return Object.hasOwn(KEY_STAGE_YEARS, keyStage);
}

/**
 * Sub-subjects showing primary content by year only. Working scientifically is
 * per key stage, so it repeats under each year. Strand view unaffected.
 */
export function spreadsKeyStageAcrossYears(subsubjectSlug: string): boolean {
  return SCIENCE_DISCIPLINE_SLUGS.includes(subsubjectSlug);
}

/**
 * Whether a descriptor belongs in a year or key stage view of a sub-subject
 * that spreads key stages across years. A descriptor's year group takes
 * precedence over its key stage.
 */
export function isInYearOrKeyStageView(
  contentDescriptor: ContentDescriptor,
  yearOrKeyStage: string,
): boolean {
  if (contentDescriptor.yeargroup) {
    return contentDescriptor.yeargroup === yearOrKeyStage;
  }
  return isPrimaryKeyStage(contentDescriptor.keystage)
    ? KEY_STAGE_YEARS[contentDescriptor.keystage].includes(yearOrKeyStage)
    : contentDescriptor.keystage === yearOrKeyStage;
}

/**
 * The views of a sub-subject that spreads key stages across years: KS1 and KS2
 * are replaced by every year they span.
 */
export function spreadKeyStagesAcrossYears({
  years,
  keyStages,
}: {
  years: string[];
  keyStages: string[];
}) {
  const spread = keyStages
    .filter(isPrimaryKeyStage)
    .flatMap((keyStage) => KEY_STAGE_YEARS[keyStage]);
  return {
    years: sortYears([...new Set([...years, ...spread])]),
    keyStages: sortKeyStages(
      keyStages.filter((keyStage) => !isPrimaryKeyStage(keyStage)),
    ),
  };
}
