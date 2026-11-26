"use client";
import { OakFlex } from "@oaknational/oak-components";

import PortableTextStem from "@/components/atoms/PortableTextStem";

/**
 * Multi-paragraph body copy. Paragraphs get their own column so the space
 * between them is consistent, rather than inherited from the parent's gap.
 */
export default function ProseText({ text }: { text: string }) {
  return (
    <OakFlex $flexDirection="column" $gap={["spacing-20", "spacing-24"]}>
      <PortableTextStem $font={["body-2", "body-1"]} text={text} />
    </OakFlex>
  );
}
