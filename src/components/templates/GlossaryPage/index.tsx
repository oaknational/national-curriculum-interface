"use client";
import {
  OakBox,
  OakBreadcrumbs,
  OakFlex,
  OakHeading,
  OakLI,
  OakMaxWidth,
  OakP,
  OakUL,
} from "@oaknational/oak-components";

import ContentColumn from "@/components/atoms/ContentColumn";
import GlossaryEntry from "@/components/molecules/GlossaryEntry";
import { withSubjectName, type GlossaryPageCopy } from "@/config/cms";
import type { Glossary } from "@/schemas";
import { glossaryTermIds } from "@/utils/glossary";
import { buildSubjectOverviewUrl } from "@/utils/url";

const TERMS_IN_DEFINITIONS_HEADING_ID = "terms-in-definitions";
const TERMS_HEADING_ID = "glossary-terms";

/** A sub-subject's full glossary, with definitions and examples for each term. */
export default function GlossaryPage({
  subjectSlug,
  subjectName,
  glossary,
  copy,
}: {
  subjectSlug: string;
  subjectName: string;
  glossary: Glossary[];
  copy: GlossaryPageCopy;
}) {
  const { intro, termsInDefinitions, termsTitle } = copy;
  const title = `${subjectName} glossary`;
  const termIds = glossaryTermIds(
    glossary.map((term) => term.name),
    [TERMS_IN_DEFINITIONS_HEADING_ID, TERMS_HEADING_ID],
  );

  return (
    <OakBox $background="bg-neutral">
      <OakMaxWidth>
        <OakFlex
          $ph={["spacing-20", "spacing-40", "spacing-0"]}
          $pt="spacing-24"
          $pb="spacing-12"
        >
          <OakBreadcrumbs
            breadcrumbs={[
              { text: "Home", href: "/" },
              {
                text: subjectName,
                href: buildSubjectOverviewUrl(subjectSlug),
              },
              { text: title },
            ]}
          />
        </OakFlex>
      </OakMaxWidth>
      <OakMaxWidth $justifyContent="center" $alignItems="center">
        <ContentColumn>
          <OakFlex $flexDirection="column" $gap={["spacing-16", "spacing-24"]}>
            <OakHeading tag="h1" $font={["heading-4", "heading-3"]}>
              {title}
            </OakHeading>
            {intro.map((paragraph) => (
              <OakP key={paragraph} $font={["body-2", "body-1"]}>
                {withSubjectName(paragraph, subjectName)}
              </OakP>
            ))}
          </OakFlex>
          <OakFlex as="section" $flexDirection="column">
            <OakHeading
              tag="h2"
              id={TERMS_IN_DEFINITIONS_HEADING_ID}
              $font={["heading-5", "heading-4"]}
              $mb={["spacing-16", "spacing-24"]}
            >
              {termsInDefinitions.title}
            </OakHeading>
            <OakP $mb="spacing-16" $font={["body-2", "body-1"]}>
              {termsInDefinitions.paragraphs.join(" ")}
            </OakP>
          </OakFlex>

          <OakFlex as="section" $flexDirection="column">
            <OakHeading
              id={TERMS_HEADING_ID}
              tag="h2"
              $font={["heading-5", "heading-4"]}
              $mb={["spacing-20", "spacing-40"]}
            >
              {termsTitle}
            </OakHeading>
            <OakUL
              $reset
              $display="flex"
              $flexDirection="column"
              $gap={["spacing-32", "spacing-40"]}
              aria-labelledby={TERMS_HEADING_ID}
            >
              {glossary.map((term, i) => (
                <OakLI key={termIds[i]}>
                  <GlossaryEntry
                    term={term}
                    headingTag="h3"
                    headingId={termIds[i]}
                  />
                </OakLI>
              ))}
            </OakUL>
          </OakFlex>
        </ContentColumn>
      </OakMaxWidth>
    </OakBox>
  );
}
