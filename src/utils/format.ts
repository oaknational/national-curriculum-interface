import { type ValidKeyStage, type ValidYearGroup } from "@/utils/sorting";
import { phaseFromKeystage, type ValidPhaseSlug } from "@/utils/phase";

const keyStageLookup: Record<ValidKeyStage, string> = {
  ks1: "Key stage 1",
  ks2: "Key stage 2",
  ks3: "Key stage 3",
  ks4: "Key stage 4",
  "ks1&ks2": "Key stage 1 & 2",
  "ks2&ks3": "Key stages 2-3",
  "ks3&ks4": "Key stage 3 & 4",
};

const yearLookup: Record<ValidYearGroup, string> = {
  year1: "Year 1",
  year2: "Year 2",
  year3: "Year 3",
  "year3&4": "Year 3 & 4",
  year4: "Year 4",
  year5: "Year 5",
  "year5&6": "Year 5 & 6",
  year6: "Year 6",
};

const phaseLookup: Record<ValidPhaseSlug, string> = {
  primary: "Primary",
  secondary: "Secondary",
};

export function yearSlugToText(slug: string) {
  return yearLookup[slug as ValidYearGroup] ?? slug;
}

export function keyStageSlugToText(slug: string) {
  return keyStageLookup[slug as ValidKeyStage] ?? slug;
}

export function yearOrKeyStageSlugToText(slug: string) {
  return (
    keyStageLookup[slug as ValidKeyStage] ??
    yearLookup[slug as ValidYearGroup] ??
    phaseLookup[slug as ValidPhaseSlug] ??
    slug
  );
}

// Phase-grouped sub-subjects (RSHE) label their combined key stages by phase,
// the way the interface does. Everything else keeps its usual label.
export function yearOrKeyStageLabel(
  slug: string,
  { groupByPhase = false }: { groupByPhase?: boolean } = {},
) {
  const phase = groupByPhase ? phaseFromKeystage(slug) : undefined;
  return phase ? phase.label : yearOrKeyStageSlugToText(slug);
}

export function phaseSlugToText(slug: string) {
  return phaseLookup[slug as ValidPhaseSlug] ?? slug;
}

// Key stage content shown on a year view (the sciences' thinking and working
// scientifically) is for the whole key stage, so it keeps the key stage label.
export function resolveYearOrKsLabel(
  ksOrYearSlug: string | undefined,
  contentDescriptor: { yeargroup?: string; keystage: string },
): string {
  if (ksOrYearSlug?.startsWith("year") && !contentDescriptor.yeargroup) {
    return yearOrKeyStageSlugToText(contentDescriptor.keystage);
  }
  return yearOrKeyStageSlugToText(
    ksOrYearSlug ?? contentDescriptor.yeargroup ?? contentDescriptor.keystage,
  );
}

// Subject names read lowercase mid-sentence, except English (a proper noun).
export function aimsIntro(subjectName: string) {
  const name =
    subjectName === "English" ? subjectName : subjectName.toLowerCase();
  return `The national curriculum for ${name} aims to ensure that all pupils:`;
}
