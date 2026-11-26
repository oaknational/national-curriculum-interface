"use client";
import { OakInlineBanner } from "@oaknational/oak-components";

import { scienceDeliveryMessage } from "./messages";

/**
 * Tells teachers which of the sciences a sub-strand's content must be taught
 * within. Renders nothing when there is no message for the sub-strand.
 */
export default function ScienceDeliveryBanner({
  deliverySubjectSlugs,
  strandDeliverySubjectSlugs,
}: {
  deliverySubjectSlugs?: string[];
  strandDeliverySubjectSlugs?: string[];
}) {
  const message = scienceDeliveryMessage(
    deliverySubjectSlugs,
    strandDeliverySubjectSlugs,
  );

  if (!message) {
    return null;
  }

  return <OakInlineBanner isOpen type="info" message={message} />;
}
