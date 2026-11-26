import { Category } from "@/config/constants";

export function decodeUrlComponents<
  T extends Record<string, string | string[]>,
>(params: T): T {
  const out: Record<string, string | string[]> = {};
  for (const [key, value] of Object.entries(params)) {
    out[key] = Array.isArray(value)
      ? value.map((item) => decodeURIComponent(item))
      : decodeURIComponent(value);
  }
  return out as T;
}

export const OVERVIEW_SLUG = "overview";

/** The landing page for a subject: its overview in the given category. */
export function buildSubjectOverviewUrl(
  subjectSlug: string,
  category: Category = Category.BY_KEY_STAGE,
): string {
  return `/subjects/${subjectSlug}/${category}/${OVERVIEW_SLUG}`;
}

export function buildByKeystageUrl(
  subjectSlug: string,
  keyStageSlug: string,
): string {
  return `/subjects/${subjectSlug}/${Category.BY_KEY_STAGE}/${keyStageSlug}`;
}

export function buildByStrandUrl(
  subjectSlug: string,
  strandSlug: string,
): string {
  return `/subjects/${subjectSlug}/${Category.BY_STRAND}/${strandSlug}`;
}

export const GLOSSARY_SLUG = "glossary";

export function buildGlossaryUrl(subjectSlug: string): string {
  return `/subjects/${subjectSlug}/${GLOSSARY_SLUG}`;
}
