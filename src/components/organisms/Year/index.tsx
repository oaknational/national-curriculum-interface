"use client";
import { OakBox, OakFlex } from "@oaknational/oak-components";
import { Fragment } from "react";

import { SubStrandCard } from "@/components/molecules/SubStrandCard";
import StrandCard from "@/components/molecules/StrandCard";
import type {
  ContentDescriptor,
  Strand,
  SubContentDescriptor,
} from "@/schemas";
import type { SubStrandWithDeliverySubjects } from "@/utils/data";

export type YearProps = {
  baseUrl: string;
  subjectSlug: string;
  strands: Strand[];
  subStrands: SubStrandWithDeliverySubjects[];
  contentDescriptors: ContentDescriptor[];
  subContentDescriptors: SubContentDescriptor[];
};
export default function Year({
  baseUrl,
  subjectSlug,
  strands,
  subStrands,
  contentDescriptors,
  subContentDescriptors,
}: YearProps) {
  return (
    <OakFlex
      $flexGrow={1}
      $flexDirection={"column"}
      // Extra space below the content supports side-navigation scrolling.
      style={{ marginBottom: "10vh" }}
      $maxWidth="spacing-800"
    >
      {strands.map((strand, strandIndex) => {
        return (
          <Fragment key={strand._id}>
            <OakFlex $flexDirection={"column"} $flexGrow={1}>
              <StrandCard strand={strand}>
                {subStrands
                  .filter((subStrand) => subStrand._strandId === strand._id)
                  .map((subStrand) => {
                    return (
                      <SubStrandCard
                        key={subStrand._id}
                        sectionId={strand.slug}
                        baseUrl={baseUrl}
                        subjectSlug={subjectSlug}
                        subStrand={subStrand}
                        contentDescriptors={contentDescriptors}
                        subContentDescriptors={subContentDescriptors}
                      />
                    );
                  })}
              </StrandCard>
            </OakFlex>
            {strandIndex < strands.length - 1 && (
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
