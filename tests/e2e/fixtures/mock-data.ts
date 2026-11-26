import { store } from "@/fixtures/basic";
import type { ContentDescriptor, KeyStage, SubStrand } from "@/schemas";

// Slug constants — kept for use in existing tests
export const MATHEMATICS_SLUG = "mathematics";
export const COMPUTING_SLUG = "computing";
export const ART_SLUG = "art-and-design";
export const COMPUTING_STRAND_SLUG = "computer-science";
export const MATHEMATICS_STRAND_SLUG = "number";
export const KS3_SLUG = "ks3";
// Has non-statutory guidance, so the "Additional information" modal renders.
export const ART_STRAND_SLUG = "making";
export const ART_DESCRIPTOR_SLUG = "sculpture.ks3";
// Its only sub-strand duplicates it, so there are no sub-strands to filter by.
export const ART_UNSPLIT_STRAND_SLUG = "exploring";
// Several descriptors with guidance on one page, using the history layout.
export const HISTORY_SLUG = "history";
export const HISTORY_STRAND_SLUG = "historical-knowledge";
// Where the fixture has `$$...$$` stems.
export const YEAR2_SLUG = "year2";
export const KS4_SLUG = "ks4";
export const YEAR1_SLUG = "year1";

// Typed accessors into the mock fixture store

function findBySlug<T extends { slug: string }>(
  items: readonly T[],
  slug: string,
  label: string,
): T {
  const match = items.find((item) => item.slug === slug);
  if (!match) throw new Error(`No ${label} fixture for slug "${slug}"`);
  return match;
}

export function subStrandBySlug(slug: string): SubStrand {
  return findBySlug(store.substrand, slug, "sub-strand");
}

export function subStrandsForStrand(strandSlug: string): SubStrand[] {
  const strand = findBySlug(store.strand, strandSlug, "strand");
  return store.substrand.filter((s) => s._strandId === strand._id);
}

export function contentDescriptorForSubStrandAndKeyStage(
  subStrandSlug: string,
  keystage: KeyStage,
): ContentDescriptor {
  const subStrand = subStrandBySlug(subStrandSlug);
  const match = store.contentdescriptor.find(
    (cd) =>
      cd._subStrandId === subStrand._id &&
      cd.keystage === keystage &&
      !cd.yeargroup,
  );
  if (!match)
    throw new Error(`No ${subStrandSlug} content descriptor for ${keystage}`);
  return match;
}
