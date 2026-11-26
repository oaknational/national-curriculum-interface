"use client";
import {
  OakBox,
  OakFlex,
  OakHeading,
  OakLI,
  OakLink,
  OakP,
  OakUL,
} from "@oaknational/oak-components";

import OverviewSection from "./OverviewSection";
import { OVERVIEW_SECTION_IDS } from "./overviewSectionIds";
import {
  getPracticesTitle,
  isAimsVisible,
  isGlossaryVisible,
  isRationaleVisible,
  isStrandsVisible,
  isSubjectPracticesVisible,
  isToolsAndDatasetsVisible,
} from "./overviewSectionPresence";
import { OVERVIEW_SECTION_TITLES } from "./overviewSectionTitles";

import PortableTextStem from "@/components/atoms/PortableTextStem";
import ProseText from "@/components/atoms/ProseText";
import { cmsGlossary, withSubjectName } from "@/config/cms";
import { isRsheSubject } from "@/utils/data";
import { aimsIntro } from "@/utils/format";
import type { SubSubject } from "@/schemas/SubSubject";
import type { Strand } from "@/schemas/Strand";
import { buildByStrandUrl } from "@/utils/url";
import { track } from "@/analytics/track";

export type OverviewProps = Pick<
  SubSubject,
  | "name"
  | "slug"
  | "rationale"
  | "aims"
  | "tools_and_datasets"
  | "subject_practices"
> & {
  strands: Pick<Strand, "_id" | "name" | "slug">[];
  /** The full glossary page, for sub-subjects that have one. */
  glossaryHref?: string;
};

function ProseSection({
  id,
  title,
  value,
}: {
  id?: string;
  title: string;
  value: string;
}) {
  return (
    <OverviewSection id={id} title={title}>
      <ProseText text={value} />
    </OverviewSection>
  );
}

export default function Overview({
  aims,
  rationale,
  name,
  slug,
  tools_and_datasets: toolsAndDatasets,
  subject_practices: subjectPractices,
  strands,
  glossaryHref,
}: OverviewProps) {
  const input = {
    aims,
    rationale,
    name,
    slug,
    tools_and_datasets: toolsAndDatasets,
    subject_practices: subjectPractices,
  };

  return (
    <OakFlex
      $flexDirection="column"
      $gap={["spacing-40", "spacing-56"]}
      $pl={["spacing-20", "spacing-40"]}
      $pr={["spacing-20", "spacing-0"]}
      $pb={["spacing-56", "spacing-64"]}
      $maxWidth="spacing-800"
      $width="100%"
    >
      {isRationaleVisible(input) && (
        <ProseSection
          id={OVERVIEW_SECTION_IDS.RATIONALE}
          title={OVERVIEW_SECTION_TITLES.RATIONALE}
          value={rationale}
        />
      )}
      {isAimsVisible(input) && (
        <OverviewSection
          id={OVERVIEW_SECTION_IDS.AIMS}
          title={OVERVIEW_SECTION_TITLES.AIMS}
        >
          {!isRsheSubject(slug) && (
            <OakP $mb="spacing-16" $font={["body-2", "body-1"]}>
              {aimsIntro(name)}
            </OakP>
          )}
          <OakUL
            $pl="spacing-16"
            $display="flex"
            $flexDirection="column"
            $gap="spacing-16"
          >
            {aims.map((aim) => (
              <OakLI key={aim} $font={["body-2", "body-1"]}>
                <PortableTextStem $font={["body-2", "body-1"]} text={aim} />
              </OakLI>
            ))}
          </OakUL>
        </OverviewSection>
      )}
      {isToolsAndDatasetsVisible(input) && (
        <ProseSection
          id={OVERVIEW_SECTION_IDS.TOOLS_AND_DATASETS}
          title={OVERVIEW_SECTION_TITLES.TOOLS_AND_DATASETS}
          value={toolsAndDatasets}
        />
      )}
      {isSubjectPracticesVisible(input) && subjectPractices && (
        <OverviewSection
          id={OVERVIEW_SECTION_IDS.PRACTICES}
          title={getPracticesTitle(input)}
        >
          <OakFlex $flexDirection="column" $gap={["spacing-20", "spacing-24"]}>
            {subjectPractices.intro && (
              <ProseText text={subjectPractices.intro} />
            )}
            {subjectPractices.practices.map((practice) => (
              <OakFlex key={practice.name} $flexDirection="column">
                <OakHeading
                  tag="h4"
                  $font={["heading-7", "heading-6"]}
                  $mb="spacing-8"
                >
                  {practice.name}
                </OakHeading>
                {practice.statements.length > 1 ? (
                  <OakUL $pl="spacing-16">
                    {practice.statements.map((statement) => (
                      <OakLI
                        key={statement}
                        $mb="spacing-8"
                        $font={["body-2", "body-1"]}
                      >
                        <PortableTextStem
                          $font={["body-2", "body-1"]}
                          text={statement}
                        />
                      </OakLI>
                    ))}
                  </OakUL>
                ) : (
                  // A list of one reads as a stray bullet (e.g. PE).
                  practice.statements.map((statement) => (
                    <PortableTextStem
                      key={statement}
                      $font={["body-2", "body-1"]}
                      text={statement}
                    />
                  ))
                )}
              </OakFlex>
            ))}
            {subjectPractices.notes && (
              <ProseText text={subjectPractices.notes} />
            )}
          </OakFlex>
        </OverviewSection>
      )}
      {isGlossaryVisible(glossaryHref) && (
        <OverviewSection
          id={OVERVIEW_SECTION_IDS.GLOSSARY}
          title={OVERVIEW_SECTION_TITLES.GLOSSARY}
        >
          <OakBox>
            <OakLink
              isTrailingIcon={true}
              href={glossaryHref}
              $font={["body-2", "body-1"]}
              onClick={() =>
                track("glossary_page_selected", {
                  link_area: "overview",
                  link_url: glossaryHref,
                })
              }
            >
              {withSubjectName(cmsGlossary.overview.linkText, name)}
            </OakLink>
          </OakBox>
        </OverviewSection>
      )}
      {isStrandsVisible(strands) && (
        <OverviewSection
          id={OVERVIEW_SECTION_IDS.STRANDS}
          title={OVERVIEW_SECTION_TITLES.STRANDS}
        >
          <OakUL
            $reset
            $display="flex"
            $flexDirection="column"
            $gap="spacing-24"
            $mt={["spacing-24", "spacing-16"]}
          >
            {strands.map((strand) => {
              const href = buildByStrandUrl(slug, strand.slug);

              return (
                <OakLI key={strand._id} $font={["body-2", "body-1"]}>
                  <OakLink
                    isTrailingIcon={true}
                    iconName="chevron-right"
                    href={href}
                    onClick={() =>
                      track("strand_selected", {
                        strand_slug: strand.slug,
                        link_text: strand.name,
                        link_url: href,
                      })
                    }
                  >
                    {strand.name}
                  </OakLink>
                </OakLI>
              );
            })}
          </OakUL>
        </OverviewSection>
      )}
    </OakFlex>
  );
}
