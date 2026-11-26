"use client";
import { OakBox, OakFlex, OakHeading } from "@oaknational/oak-components";
import { Fragment } from "react/jsx-runtime";
import { useSearchParams } from "next/navigation";
import { Suspense, useContext, useMemo } from "react";

import { SubStrandCard } from "@/components/molecules/SubStrandCard";
import { ContentDescriptor, Strand, SubContentDescriptor } from "@/schemas";
import { yearOrKeyStageSlugToText } from "@/utils/format";
import {
  filterByKeyStageOrYear,
  filterContentDescriptorsBySubStrandSlug,
  filterSubContentDescriptorsByContentDescriptors,
  filterSubStrandsByContentDescriptors,
  keyStagesFromContentDescriptors,
  yearsFromContentDescriptors,
  type SubStrandWithDeliverySubjects,
} from "@/utils/data";
import { phasesFromContentDescriptors } from "@/utils/phase";
import { sortMixed, splitByPhase } from "@/utils/sorting";
import { subStrandWithComposedStatement } from "@/utils/statement";
import { StackedHeaderOffsetContext } from "@/context/StackedHeaderOffset";
import { buildByStrandUrl } from "@/utils/url";

function filterToSubStrand(
  input: ByStrandPageProps,
  subStrandSlug?: string | null,
) {
  const selectedSubStrand = input.subStrands.find(
    (subStrand) => subStrand.slug === subStrandSlug,
  );
  if (!selectedSubStrand) return input;

  const contentDescriptors = filterContentDescriptorsBySubStrandSlug(
    input.contentDescriptors,
    input.subStrands,
    subStrandSlug,
  );
  const contentDescriptorsIds = contentDescriptors.map((cd) => cd._id);
  const subContentDescriptors = input.subContentDescriptors.filter((scd) => {
    return contentDescriptorsIds.includes(scd._contentDescriptorId);
  });
  return {
    subStrands: [selectedSubStrand],
    contentDescriptors,
    subContentDescriptors,
  };
}

export type ByStrandPageProps = {
  baseUrl: string;
  subjectSlug: string;
  strand: Strand;
  subStrands: SubStrandWithDeliverySubjects[];
  contentDescriptors: ContentDescriptor[];
  subContentDescriptors: SubContentDescriptor[];
  groupByPhase?: boolean;
};

/**
 * `?subStrand=` is read on the client only — a server read would make the route
 * dynamic. During prerendering `useSearchParams` client-renders everything up
 * to the nearest Suspense boundary, so the fallback is the *unfiltered* view:
 * the static HTML carries the full strand and hydration narrows it.
 */
export function ByStrand(props: ByStrandPageProps) {
  return (
    <Suspense fallback={<ByStrandSections {...props} />}>
      <FilteredByStrand {...props} />
    </Suspense>
  );
}

function FilteredByStrand(props: ByStrandPageProps) {
  const searchParams = useSearchParams();
  const filtered = useMemo(
    () => filterToSubStrand(props, searchParams?.get("subStrand")),
    [props, searchParams],
  );

  return <ByStrandSections {...props} {...filtered} />;
}

function ByStrandSections(props: ByStrandPageProps) {
  const { subStrands, contentDescriptors, subContentDescriptors } = props;
  const years = yearsFromContentDescriptors(contentDescriptors);
  const keyStages = keyStagesFromContentDescriptors(contentDescriptors);
  const phases = splitByPhase(sortMixed([...years, ...keyStages]));
  const stackedHeaderOffset = useContext(StackedHeaderOffsetContext);
  const sections = props.groupByPhase
    ? phasesFromContentDescriptors(contentDescriptors).map((phase) => ({
        id: phase.slug,
        heading: phase.label,
        filterSlug: phase.keystage,
      }))
    : [...phases.primary, ...phases.crossPhase, ...phases.secondary].map(
        (slug) => ({
          id: slug,
          heading: yearOrKeyStageSlugToText(slug),
          filterSlug: slug,
        }),
      );

  return (
    <OakFlex $flexGrow={1} $flexDirection={"column"}>
      {sections.map((section, index) => {
        const contentDescriptorsFiltered = filterByKeyStageOrYear(
          contentDescriptors,
          section.filterSlug,
        );
        const subContentDescriptorsFiltered =
          filterSubContentDescriptorsByContentDescriptors(
            subContentDescriptors,
            contentDescriptorsFiltered,
          );
        const filteredSubStrands = filterSubStrandsByContentDescriptors(
          subStrands,
          contentDescriptorsFiltered,
        );

        if (filteredSubStrands.length < 1) return;

        return (
          <Fragment key={section.id}>
            <OakFlex $flexDirection={"column"} $flexGrow={1}>
              <OakFlex
                $flexDirection={"column"}
                $gap={["spacing-20", "spacing-24"]}
                id={section.id}
                style={{ scrollMarginTop: stackedHeaderOffset + 16 }}
                $maxWidth="spacing-800"
              >
                <OakHeading tag="h3" $font={["heading-5", "heading-4"]}>
                  {section.heading}
                </OakHeading>
                {filteredSubStrands.map((subStrand) => {
                  return (
                    <SubStrandCard
                      key={subStrand._id}
                      sectionId={section.id}
                      subStrand={subStrandWithComposedStatement(
                        subStrand,
                        contentDescriptorsFiltered,
                      )}
                      baseUrl={buildByStrandUrl(
                        props.subjectSlug,
                        props.strand.slug,
                      )}
                      subjectSlug={props.subjectSlug}
                      contentDescriptors={contentDescriptorsFiltered}
                      subContentDescriptors={subContentDescriptorsFiltered}
                    />
                  );
                })}
              </OakFlex>
            </OakFlex>
            {index < sections.length - 1 && (
              <OakBox
                $maxWidth="spacing-800"
                $mv={["spacing-64", "spacing-80"]}
                $bt={"border-solid-m"}
                $borderColor={"border-neutral-lighter"}
              />
            )}
          </Fragment>
        );
      })}
    </OakFlex>
  );
}
