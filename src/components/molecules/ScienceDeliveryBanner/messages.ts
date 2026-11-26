import { SCIENCE_DISCIPLINE_SLUGS } from "@/utils/data";

/**
 * Banner copy naming which sciences a sub-strand is taught within. Null for
 * single-sub-subject strands or non-science delivery. Same on year and key stage
 * views.
 */
export function scienceDeliveryMessage(
  deliverySubjectSlugs: string[] = [],
  strandDeliverySubjectSlugs: string[] = [],
) {
  if (strandDeliverySubjectSlugs.length < 2) {
    return null;
  }

  const disciplines = SCIENCE_DISCIPLINE_SLUGS.filter((slug) =>
    deliverySubjectSlugs.includes(slug),
  );

  if (disciplines.length < 1) {
    return null;
  }

  const deliveredByWholeStrand = strandDeliverySubjectSlugs.every((slug) =>
    deliverySubjectSlugs.includes(slug),
  );

  if (deliveredByWholeStrand) {
    return `This content can be taught through any of the sciences (${joinWithOr(
      disciplines,
    )}) in any year group within this key stage.`;
  }

  return `This content must be taught within ${joinWithOr(
    disciplines,
  )} in any year group within this key stage.`;
}

/** Joins items as a list with "or" before the last: "a, b or c". */
function joinWithOr(items: string[]) {
  if (items.length < 2) {
    return items.join("");
  }
  return `${items.slice(0, -1).join(", ")} or ${items[items.length - 1]}`;
}
