import { Strand } from "@/schemas";
import { generateId, getIdForSlug, nameFromSlug } from "@/utils/fixture";

export type StrandDef = {
  slug: string;
  name: string;
  subSubjectSlug: string;
  deliverySubjectSlugs?: string[];
};

export function fixtureStrand(
  partialData: Pick<Strand, "slug"> & Partial<Strand>,
  refs: { subSubjectSlug: string; deliverySubjectSlugs?: string[] },
): Strand {
  const deliverySubjectSlugs = refs.deliverySubjectSlugs ?? [
    refs.subSubjectSlug,
  ];

  return {
    _id: generateId(partialData.slug, "strand"),
    _subSubjectId: getIdForSlug(refs.subSubjectSlug, "sub-subject"),
    name: nameFromSlug(partialData.slug),
    description: "Strand description",
    deliverySubjectIds: deliverySubjectSlugs.flatMap((slug) => {
      const id = getIdForSlug(slug, "sub-subject");
      return id ? [id] : [];
    }),
    ...partialData,
  };
}
