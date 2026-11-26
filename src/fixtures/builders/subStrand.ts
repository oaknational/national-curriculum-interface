import { SubStrand } from "@/schemas";
import { SubStrandWithDeliverySubjects } from "@/utils/data";
import { generateId, getIdForSlug, nameFromSlug } from "@/utils/fixture";

export type SubStrandDef = {
  slug: string;
  name: string;
  strandSlug: string;
  description?: string;
  progression_ks1?: string;
  progression_ks2?: string;
  progression_ks3?: string;
  progression_ks4?: string;
  statement?: string;
  duplicatesStrand?: boolean;
  deliverySubjectSlugs?: string[];
};

export function fixtureSubStrand(
  partialData: Pick<SubStrand, "slug"> & Partial<SubStrandWithDeliverySubjects>,
  refs: {
    strandSlug: string;
    deliverySubjectSlugs?: string[];
    strandDeliverySubjectSlugs?: string[];
  },
): SubStrandWithDeliverySubjects {
  const deliverySubjectSlugs = refs.deliverySubjectSlugs ?? [];
  const strandDeliverySubjectSlugs =
    refs.strandDeliverySubjectSlugs ?? deliverySubjectSlugs;

  return {
    _id: generateId(partialData.slug, "sub-strand"),
    _strandId: getIdForSlug(refs.strandSlug, "strand"),
    name: nameFromSlug(partialData.slug),
    description: "Sub strand description",
    progression_ks1: "",
    progression_ks2: "",
    progression_ks3: "",
    progression_ks4: "",
    contentdescriptors: [],
    duplicatesStrand: false,
    deliverySubjectIds: deliverySubjectSlugs.flatMap((slug) => {
      const id = getIdForSlug(slug, "sub-subject");
      return id ? [id] : [];
    }),
    deliverySubjectSlugs,
    strandDeliverySubjectSlugs,
    ...partialData,
  };
}
