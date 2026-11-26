"use client";
import { OakInlineBanner } from "@oaknational/oak-components";

import { PHONICS_GUIDANCE } from "@/utils/curriculum-guidance";

/**
 * Sits on any strand holding phonemes. Call sites gate on the strand's
 * descriptors, as `RsheGuidanceBanner`'s gate on `isRsheSubject`.
 */
export default function PhonicsGuidanceBanner() {
  return (
    <OakInlineBanner
      isOpen
      type="info"
      icon="info"
      message={PHONICS_GUIDANCE}
    />
  );
}
