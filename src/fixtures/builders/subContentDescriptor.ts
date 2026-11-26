import { SubContentDescriptor } from "@/schemas";
import { generateId, getIdForSlug, nameFromSlug } from "@/utils/fixture";

export function fixtureSubContentDescriptor(
  partialData: Pick<SubContentDescriptor, "slug"> &
    Partial<SubContentDescriptor>,
  refs: { contentDescriptorSlug: string },
): SubContentDescriptor {
  return {
    _id: generateId(partialData.slug, "sub-content-descriptor"),
    _contentDescriptorId: getIdForSlug(
      refs.contentDescriptorSlug,
      "content-descriptor",
    ),
    name: nameFromSlug(partialData.slug),
    type: "sub-content-descriptor",
    supporting_guidance: "",
    examples: "",
    ...partialData,
  };
}
