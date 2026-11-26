import { ContentDescriptor } from "@/schemas";
import { generateId, getIdForSlug, nameFromSlug } from "@/utils/fixture";

export function fixtureContentDescriptor(
  partialData: Pick<ContentDescriptor, "slug"> & Partial<ContentDescriptor>,
  refs: { subStrandSlug: string },
): ContentDescriptor {
  return {
    _id: partialData.slug
      ? generateId(partialData.slug, "content-descriptor")
      : "unknown",
    _subStrandId: getIdForSlug(refs.subStrandSlug, "sub-strand"),
    name: partialData.slug ? nameFromSlug(partialData.slug) : "unknown",
    type: "content-descriptor",
    keystage: "ks1",
    supporting_guidance: "",
    examples: "",
    subcontentdescriptors: [],
    ...partialData,
  };
}
