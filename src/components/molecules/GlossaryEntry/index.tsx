"use client";
import {
  OakFlex,
  OakHeading,
  OakLI,
  OakUL,
  type OakHeadingTag,
} from "@oaknational/oak-components";
import { useId } from "react";
import styled from "styled-components";

import PortableTextStem from "@/components/atoms/PortableTextStem";
import type { Glossary } from "@/schemas";

const NEXT_HEADING_TAG: Record<"h3" | "h4", OakHeadingTag> = {
  h3: "h4",
  h4: "h5",
};

// Discs even when nested in the full glossary's list of terms, where the
// browser would otherwise switch to circles.
const ExamplesList = styled(OakUL)`
  list-style-type: disc;
`;

/**
 * A term, its definition and any examples. Glossary terms used in the
 * definition and examples link through to their own definitions.
 */
export default function GlossaryEntry({
  term,
  headingTag,
  headingId,
}: {
  term: Glossary;
  /** The term's heading; "Examples" sits one level below. */
  headingTag: "h3" | "h4";
  headingId?: string;
}) {
  // Not derived from `headingId`, which another term's could clash with.
  const examplesHeadingId = useId();

  return (
    <OakFlex $flexDirection="column" $gap={["spacing-16"]}>
      <OakHeading
        id={headingId}
        tag={headingTag}
        $font={["heading-7", "heading-6"]}
      >
        {term.name}
      </OakHeading>
      <PortableTextStem
        $font={["body-2", "body-1"]}
        text={term.description}
        withGlossary
        glossaryExcludeTerm={term.name}
      />
      {term.examples.length > 0 && (
        <OakFlex $flexDirection="column" $gap="spacing-8">
          <OakHeading
            id={examplesHeadingId}
            tag={NEXT_HEADING_TAG[headingTag]}
            $font={["heading-7"]}
          >
            Examples
          </OakHeading>
          <ExamplesList
            $pl="spacing-24"
            $mv="spacing-0"
            aria-labelledby={examplesHeadingId}
          >
            {term.examples.map((example) => (
              <OakLI key={example} $mb="spacing-8" $font={["body-2", "body-1"]}>
                <PortableTextStem
                  $font={["body-2", "body-1"]}
                  text={example}
                  withGlossary
                  glossaryExcludeTerm={term.name}
                />
              </OakLI>
            ))}
          </ExamplesList>
        </OakFlex>
      )}
    </OakFlex>
  );
}
