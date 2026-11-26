import type { ContentDescriptor } from "@/schemas";
import type { ValidKeyStage } from "@/utils/sorting";

/**
 * Subsubjects (by slug) that are browsed by phase (Primary/Secondary)
 * instead of by key stage / year group.
 *
 * Both slugs listed: raw exports drop the comma, older data keeps it.
 */
export const GROUP_BY_PHASE_SUBSUBJECTS = [
  "relationships-sex-and-health-education",
  "relationships,-sex-and-health-education",
];

export const PHASE_SLUGS = ["primary", "secondary"] as const;

export type ValidPhaseSlug = (typeof PHASE_SLUGS)[number];

export type Phase = {
  slug: ValidPhaseSlug;
  label: string;
  keystage: ValidKeyStage;
};

export const PHASES: Phase[] = [
  { slug: "primary", label: "Primary", keystage: "ks1&ks2" },
  { slug: "secondary", label: "Secondary", keystage: "ks3&ks4" },
];

export function isGroupedByPhase(subsubjectSlug: string): boolean {
  return GROUP_BY_PHASE_SUBSUBJECTS.includes(subsubjectSlug);
}

export function phaseFromSlug(slug: string): Phase | undefined {
  return PHASES.find((phase) => phase.slug === slug);
}

export function phaseFromKeystage(keystage: string): Phase | undefined {
  return PHASES.find((phase) => phase.keystage === keystage);
}

export function phasesFromContentDescriptors(
  contentDescriptors: ContentDescriptor[],
): Phase[] {
  const keystages = new Set<string>(
    contentDescriptors
      .filter((descriptor) => !descriptor.yeargroup)
      .map((descriptor) => descriptor.keystage),
  );
  return PHASES.filter((phase) => keystages.has(phase.keystage));
}
